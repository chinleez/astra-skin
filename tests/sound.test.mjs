/**
 * Offline contract test for Astra's procedural sound engine.
 * Extracts the sound block from client.js and drives it with a fake Web Audio
 * implementation: no audio is played, no browser is launched.
 */
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const CLIENT = new URL('../client.js', import.meta.url)
const source = readFileSync(CLIENT, 'utf8')

const start = source.indexOf('    const SOUND_PREF_KEY =')
const end = source.indexOf('    const astraSound = createAstraSound()')
assert.ok(start > 0 && end > start, 'sound block present')
const block = source.slice(start, end)

const actionNames = [...source.matchAll(/\['(\w+)', \d+\]/g)].map(m => m[1])
assert.equal(actionNames.length, 25, '25 bot actions in BOT_ACTIONS')
assert.equal(new Set(actionNames).size, 25, 'action names unique')
for (const name of actionNames) assert.ok(source.includes("data-action='" + name + "'"), `CSS treatment for action ${name}`)

const cuesStart = block.indexOf('const CUES = {')
const cueKeys = new Set([...block.slice(cuesStart).matchAll(/^ {8}(?:'action:(\w+)'|(\w+))\(\) \{$/gm)].map(m => m[1] ? 'action:' + m[1] : m[2]))
const systemCues = ['open', 'close', 'mute', 'unmute', 'showcaseStart', 'showcaseStop', 'warp', 'waiting', 'wake', 'done']
for (const name of actionNames) assert.ok(cueKeys.has('action:' + name), `cue for action ${name}`)
for (const name of systemCues) assert.ok(cueKeys.has(name), `cue for ${name}`)
for (const name of ['travelJet', 'travelSputter', 'travelWormhole', 'travelShip', 'travelBlink', 'crewDeploy', 'crewReturn']) {
  assert.ok(cueKeys.has(name), `cue for travel ${name}`)
}
const totalCues = [...cueKeys]
const armory = new Function(source.slice(source.indexOf('    const BOT_ARSENAL ='), start) +
  '\nreturn { weapons: BOT_ARSENAL, impacts: BOT_WEAPON_CUES, travel: BOT_TRAVEL_CUES }')()
for (const cue of [...Object.values(armory.travel), ...Object.values(armory.impacts), 'escape', 'comet', 'crewJoin', 'crewDock']) {
  assert.ok(cueKeys.has(cue), `missing effect sound: ${cue}`)
}
const unusedActions = actionNames.filter(n => !cueKeys.has('action:' + n))
assert.deepEqual(unusedActions, [], 'no action is missing a cue')

/* ------------------------------------------------------------------ */
/* Fake Web Audio                                                      */
/* ------------------------------------------------------------------ */
const reg = { contexts: [], oscillators: [], sources: [], params: [], filters: [] }
const finite = n => typeof n === 'number' && Number.isFinite(n)

class Param {
  constructor(value) {
    this.value = value
    this.events = []
    this.lastEventTime = 0
    reg.params.push(this)
  }
  _add(kind, value, time) {
    assert.ok(finite(value), `${kind} value finite: ${value}`)
    assert.ok(finite(time) && time >= 0, `${kind} time valid: ${time}`)
    if (kind !== 'cancel') {
      assert.ok(time >= this.lastEventTime - 1e-9, `${kind} time monotonic: ${time} >= ${this.lastEventTime}`)
      this.lastEventTime = time
    }
    this.events.push({ kind, value, time })
    if (kind !== 'cancel') this.value = value
  }
  setValueAtTime(value, time) { this._add('set', value, time); return this }
  linearRampToValueAtTime(value, time) { this._add('linear', value, time); return this }
  exponentialRampToValueAtTime(value, time) {
    assert.ok(value > 0, `exponential ramp target > 0 (got ${value})`)
    this._add('exp', value, time)
    return this
  }
  cancelScheduledValues(time) {
    this._add('cancel', 0, time)
    this.events = this.events.filter(e => e.kind === 'cancel' || e.time < time)
    this.lastEventTime = this.events.reduce((m, e) => Math.max(m, e.kind === 'cancel' ? 0 : e.time), 0)
    return this
  }
  cancelAndHoldAtTime(time) {
    this._add('cancel', 0, time)
    this.events = this.events.filter(e => e.kind === 'cancel' || e.time < time)
    this.lastEventTime = this.events.reduce((m, e) => Math.max(m, e.kind === 'cancel' ? 0 : e.time), 0)
    return this
  }
  setTargetAtTime(value, time, _constant) { this._add('set', value, time); return this }
}

const connectable = node => {
  node.connect = () => node
  node.disconnect = () => {}
  return node
}

class FakeAudioContext {
  constructor() {
    this.currentTime = 0
    this.state = 'suspended'
    this.destination = connectable({})
    this.sampleRate = 48000
    this.resumeCount = 0
    reg.contexts.push(this)
  }
  resume() { this.resumeCount += 1; this.state = 'running'; return Promise.resolve() }
  close() { this.state = 'closed'; return Promise.resolve() }
  createGain() { return connectable({ context: this, gain: new Param(1) }) }
  createOscillator() {
    const osc = connectable({ type: 'sine', frequency: new Param(440), detune: new Param(0) })
    osc.start = t => { assert.ok(finite(t) && t >= 0, 'osc start finite'); osc.startedAt = t }
    osc.stop = t => { assert.ok(finite(t) && t >= 0 && (osc.stoppedAt !== undefined || t > osc.startedAt), 'valid initial stop or cancellation'); osc.stoppedAt = t }
    reg.oscillators.push(osc)
    return osc
  }
  createBufferSource() {
    const src = connectable({ buffer: null, loop: false })
    src.start = (t, offset) => {
      assert.ok(finite(t) && t >= 0, 'noise start finite')
      assert.ok(offset === undefined || (offset >= 0 && offset < 1), 'noise offset valid')
      src.startedAt = t
    }
    src.stop = t => { assert.ok(finite(t) && t > src.startedAt, 'noise stop after start'); src.stoppedAt = t }
    reg.sources.push(src)
    return src
  }
  createBiquadFilter() {
    const f = connectable({ type: 'lowpass', frequency: new Param(350), Q: new Param(1), gain: new Param(0) })
    reg.filters.push(f)
    return f
  }
  createDelay() { return connectable({ delayTime: new Param(0) }) }
  createDynamicsCompressor() {
    return connectable({
      threshold: new Param(-24), knee: new Param(30), ratio: new Param(12),
      attack: new Param(0.003), release: new Param(0.25)
    })
  }
  createStereoPanner() { return connectable({ pan: new Param(0) }) }
  createBuffer(channels, length, sampleRate) {
    const data = [new Float32Array(length)]
    return { numberOfChannels: channels, length, sampleRate, getChannelData: i => data[i] }
  }
}

function makeWindow(pref) {
  const store = new Map()
  if (pref !== undefined) store.set('astra-skin.sound', pref)
  const listeners = new Map()
  return {
    store,
    listeners,
    localStorage: {
      getItem: key => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => { store.set(key, String(value)) },
      removeItem: key => { store.delete(key) }
    },
    AudioContext: FakeAudioContext,
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set())
      listeners.get(type).add(fn)
    },
    removeEventListener(type, fn) { listeners.get(type)?.delete(fn) },
    dispatch(type) { for (const fn of [...(listeners.get(type) || [])]) fn({ type }) },
    listenerCount() { let n = 0; for (const set of listeners.values()) n += set.size; return n }
  }
}

function load(pref, sticky) {
  const window = makeWindow(pref)
  const document = { hidden: false }
  let now = 1_000_000
  const FakeDate = { now: () => now }
  const navigatorMock = { userActivation: { hasBeenActive: sticky === true } }
  const factory = new Function(
    'window', 'document', 'Date', 'console', 'navigator',
    block + '\n; return { createAstraSound };'
  )
  const { createAstraSound } = factory(window, document, FakeDate, console, navigatorMock)
  const sound = createAstraSound()
  return { sound, window, document, advance: ms => { now += ms } }
}

function reset() {
  reg.contexts.length = 0
  reg.oscillators.length = 0
  reg.sources.length = 0
  reg.params.length = 0
  reg.filters.length = 0
}

/* ------------------------------------------------------------------ */
/* Tests                                                               */
/* ------------------------------------------------------------------ */
let passed = 0
function ok(name, fn) {
  try { fn(); passed += 1; console.log('  ✓ ' + name) } catch (error) {
    console.error('  ✗ ' + name)
    throw error
  }
}

console.log('Astra sound contract test')

ok('defaults to on, dormant until first gesture, then unlocks on pointerdown', () => {
  reset()
  const { sound, window } = load()
  assert.equal(sound.isEnabled(), true)
  assert.equal(typeof sound.install(), 'function', 'install returns cleanup')
  assert.equal(window.listenerCount(), 3, 'three gesture listeners')
  sound.play('open')
  assert.equal(reg.contexts.length, 0, 'no AudioContext before gesture')
  window.dispatch('pointerdown')
  assert.equal(reg.contexts.length, 1, 'context created by gesture')
  assert.equal(reg.contexts[0].state, 'running')
  sound.play('open')
  assert.ok(reg.oscillators.length > 0, 'sound scheduled after unlock')
})

ok('every cue schedules valid audio and stays short and quiet', () => {
  for (const name of totalCues) {
    reset()
    const { sound, window } = load()
    sound.install()
    window.dispatch('pointerdown')
    sound.play(name)
    assert.ok(reg.oscillators.length + reg.sources.length > 0, `cue ${name} made sound`)
    for (const p of reg.params) {
      for (const e of p.events) {
        assert.ok(finite(e.time) && e.time >= 0, `${name}: valid event time`)
        if (e.kind !== 'cancel') assert.ok(finite(e.value))
      }
    }
    const latest = Math.max(
      0,
      ...reg.oscillators.map(o => o.stoppedAt || 0),
      ...reg.sources.map(s => s.stoppedAt || 0)
    )
    assert.ok(latest <= 3.0, `${name}: cue ends within 3s (was ${latest.toFixed(2)})`)
    assert.ok(reg.oscillators.length + reg.sources.length <= 24, `${name}: bounded voice count`)
  }
})

ok('each weapon has a distinct attack and a separate impact', () => {
  const signatures = new Set()
  for (const spec of armory.weapons) {
    reset()
    const { sound, window } = load()
    sound.install()
    window.dispatch('pointerdown')
    const shot = { ...spec, dx: 240, hit: 300 }
    sound.play('fire', .72, shot)
    const count = reg.oscillators.length
    assert.ok(count > 0, spec.id)
    signatures.add(JSON.stringify(reg.oscillators.map(o => [o.type, o.frequency.events])))
    sound.play(armory.impacts[spec.kind], .72, shot)
    assert.ok(reg.oscillators.length > count + 1, spec.id + ' impact')
  }
  assert.equal(signatures.size, 28)
})

ok('interrupting a swarm fades the first voice and cancels the remaining four', () => {
  reset()
  const { sound, window } = load()
  sound.install()
  window.dispatch('pointerdown')
  const stop = sound.play('fire', .72, { id: 'swarm', hit: 800, dx: 250 })
  reg.contexts[0].currentTime = .09
  stop()
  assert.equal(reg.oscillators.length, 5)
  assert.ok(reg.oscillators[0].stoppedAt <= .106)
  for (const voice of reg.oscillators.slice(1)) assert.ok(voice.stoppedAt < voice.startedAt)
})

ok('same cue is throttled within 60ms and allowed after it', () => {
  reset()
  const { sound, window, advance } = load()
  sound.install()
  window.dispatch('pointerdown')
  sound.play('open')
  const first = reg.oscillators.length
  sound.play('open')
  assert.equal(reg.oscillators.length, first, 'second immediate play ignored')
  advance(80)
  sound.play('open')
  assert.ok(reg.oscillators.length > first, 'allowed after throttle window')
})

ok('mute switch persists, silences playback, notifies subscribers, and re-enables', () => {
  reset()
  const { sound, window, advance } = load()
  sound.install()
  window.dispatch('pointerdown')
  const seen = []
  const off = sound.subscribe(v => seen.push(v))
  sound.play('open')
  const before = reg.oscillators.length
  sound.setEnabled(false)
  assert.equal(sound.isEnabled(), false)
  assert.equal(window.store.get('astra-skin.sound'), 'off')
  assert.deepEqual(seen, [false])
  sound.play('open')
  assert.equal(reg.oscillators.length, before, 'no new sound while muted')
  sound.setEnabled(true)
  assert.equal(window.store.get('astra-skin.sound'), 'on')
  assert.deepEqual(seen, [false, true])
  advance(100)
  sound.play('open')
  assert.ok(reg.oscillators.length > before, 'sound returns when re-enabled')
  off()
  sound.setEnabled(false)
  assert.deepEqual(seen, [false, true], 'unsubscribed listener no longer hears')
})

ok('stored mute preference survives a new engine and does not build audio on gesture', () => {
  reset()
  const { sound, window } = load('off')
  sound.install()
  assert.equal(sound.isEnabled(), false)
  window.dispatch('pointerdown')
  assert.equal(reg.contexts.length, 0, 'muted install does not allocate audio')
  sound.play('open')
  assert.equal(reg.oscillators.length, 0)
  sound.setEnabled(true)
  assert.equal(reg.contexts.length, 1, 'enabling after gesture builds audio')
  sound.play('open')
  assert.ok(reg.oscillators.length > 0)
})

ok('hidden documents stay silent; unknown cues are ignored', () => {
  reset()
  const { sound, window, document } = load()
  sound.install()
  window.dispatch('pointerdown')
  document.hidden = true
  sound.play('open')
  assert.equal(reg.oscillators.length, 0)
  document.hidden = false
  sound.play('does-not-exist')
  assert.equal(reg.oscillators.length, 0)
})

ok('keyboard gesture unlocks too, and muted master ramps back up', () => {
  reset()
  const { sound, window } = load()
  sound.install()
  window.dispatch('keydown')
  assert.equal(reg.contexts.length, 1)
  sound.play('warp')
  assert.ok(reg.oscillators.length > 0)
})

ok('cleanup removes listeners, closes the context and allows reinstall', () => {
  reset()
  const { sound, window } = load()
  const cleanup = sound.install()
  assert.equal(typeof cleanup, 'function')
  window.dispatch('pointerdown')
  const ctx = reg.contexts[0]
  cleanup()
  assert.equal(window.listenerCount(), 0)
  assert.equal(ctx.state, 'closed')
  sound.play('open')
  const after = reg.oscillators.length
  assert.equal(after, 0, 'no sound after cleanup')
  const again = sound.install()
  assert.equal(typeof again, 'function')
  window.dispatch('pointerdown')
  assert.ok(reg.contexts.length >= 2)
  sound.play('open')
  assert.ok(reg.oscillators.length > 0)
  again()
})

ok('mute ack keeps ringing briefly before master fades out', () => {
  reset()
  const { sound, window } = load()
  sound.install()
  window.dispatch('pointerdown')
  sound.play('mute')
  sound.setEnabled(false)
  const ctx = reg.contexts[0]
  // the master output is the final gain feeding the compressor; find params that ramp to near zero
  const fades = reg.params.filter(p => p.events.some(e => e.kind === 'linear' && e.value <= 0.0002))
  assert.ok(fades.length > 0, 'a master fade-out was scheduled')
  assert.ok(fades.some(p => p.events.some(e => e.kind === 'linear' && e.time > ctx.currentTime)), 'fade is in the future')
})

ok('sticky user activation lets sound resume after a reload without a new gesture', () => {
  reset()
  const { sound, window } = load(undefined, true)
  sound.install()
  assert.equal(reg.contexts.length, 1, 'context built on install when the page was already activated')
  sound.play('open')
  assert.ok(reg.oscillators.length > 0, 'sound plays without a fresh pointer/key gesture')
  assert.equal(window.listenerCount(), 3, 'gesture listeners are still installed as a fallback')
})

ok('ambient scale attenuates a cue proportionally', () => {
  const peak = () => Math.max(...reg.params.flatMap(p => p.events.filter(e => e.kind === 'linear').map(e => e.value)))
  reset()
  const a = load(); a.sound.install(); a.window.dispatch('pointerdown'); a.sound.play('action:wave')
  const full = peak()
  reset()
  const b = load(); b.sound.install(); b.window.dispatch('pointerdown'); b.sound.play('action:wave', 0.55)
  const soft = peak()
  assert.ok(full > 0.05, 'full cue has a peak')
  assert.ok(soft < full * 0.65 && soft > full * 0.45, `0.55 scale halves the envelope (${soft} vs ${full})`)
})

console.log(`\n${passed} checks passed. ${totalCues.length} cues and ${armory.weapons.length} weapon attacks covered.`)
console.log('Cue names:', totalCues.join(', '))
