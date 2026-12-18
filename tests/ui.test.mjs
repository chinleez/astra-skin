/**
 * Component wiring test for the Astra sound effects.
 * Renders the real client module (captured from __ModuleLoader__.load) with
 * react-test-renderer; no browser is launched and no real audio is played.
 */
import React from 'react'
import TestRenderer from 'react-test-renderer'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const { act } = TestRenderer
globalThis.IS_REACT_ACT_ENVIRONMENT = true
const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')

const locStart = source.indexOf('const LOCALES = {')
const locEnd = source.indexOf('/* The composer slot detects', locStart)
const LOCALES = new Function(
  'return ' + source.slice(locStart + 'const LOCALES = '.length, locEnd).trim().replace(/;$/, '')
)()
const translate = key => LOCALES.en[key] || key

/* ------------------------------------------------------------------ */
/* browser mocks                                                       */
/* ------------------------------------------------------------------ */
const audio = { contexts: [], oscillators: [], sources: [] }
class FakeAudioContext {
  constructor() {
    this.currentTime = 0
    this.state = 'suspended'
    this.sampleRate = 48000
    this.destination = { connect() {} }
    audio.contexts.push(this)
  }
  resume() { this.state = 'running'; return Promise.resolve() }
  close() { this.state = 'closed'; return Promise.resolve() }
  createGain() { return { context: this, gain: param(1), connect() {}, disconnect() {} } }
  createOscillator() {
    const o = { type: 'sine', frequency: param(440), detune: param(0), connect() {}, start(t) { this.startedAt = t }, stop(t) { this.stoppedAt = t } }
    audio.oscillators.push(o)
    return o
  }
  createBufferSource() {
    const s = { buffer: null, loop: false, connect() {}, start(t) { this.startedAt = t }, stop(t) { this.stoppedAt = t } }
    audio.sources.push(s)
    return s
  }
  createBiquadFilter() { return { type: 'lowpass', frequency: param(350), Q: param(1), gain: param(0), connect() {} } }
  createDelay() { return { delayTime: param(0), connect() {} } }
  createDynamicsCompressor() { return { threshold: param(-24), knee: param(30), ratio: param(12), attack: param(0.003), release: param(0.25), connect() {} } }
  createStereoPanner() { return { pan: param(0), connect() {} } }
  createBuffer(c, length, rate) { const data = new Float32Array(length); return { length, sampleRate: rate, getChannelData: () => data } }
}
function param(value) {
  const p = { value, events: [], setValueAtTime(v, t) { this.events.push(['set', v, t]) }, linearRampToValueAtTime(v, t) { this.events.push(['lin', v, t]) }, exponentialRampToValueAtTime(v, t) { this.events.push(['exp', v, t]) }, cancelScheduledValues(t) { this.events.push(['cancel', 0, t]) }, cancelAndHoldAtTime(t) { this.events.push(['cancel', 0, t]) } }
  return p
}

const listeners = new Map()
const storage = new Map()
let capturedFactory = null
const windowMock = {
  __ModuleLoader__: { load(entry) { capturedFactory = entry.factory } },
  localStorage: {
    getItem: k => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => { storage.set(k, String(v)) },
    removeItem: k => { storage.delete(k) }
  },
  AudioContext: FakeAudioContext,
  addEventListener(type, fn) { if (!listeners.has(type)) listeners.set(type, new Set()); listeners.get(type).add(fn) },
  removeEventListener(type, fn) { listeners.get(type)?.delete(fn) },
  dispatch(type) { for (const fn of [...(listeners.get(type) || [])]) fn({ type }) },
  innerWidth: 1400,
  innerHeight: 900
}
const documentMock = {
  hidden: false,
  activeElement: null,
  body: { hasAttribute: () => false, setAttribute() {}, removeAttribute() {} },
  head: { appendChild() {} },
  getElementById: () => null,
  createElement: () => ({ setAttribute() {}, remove() {}, textContent: '', id: '' }),
  addEventListener() {},
  removeEventListener() {}
}
globalThis.window = windowMock
globalThis.document = documentMock
globalThis.requestAnimationFrame = () => 1
globalThis.cancelAnimationFrame = () => {}

new Function('window', 'document', source)(windowMock, documentMock) // captures the module factory
assert.equal(typeof capturedFactory, 'function', 'module factory captured')
const mod = capturedFactory(name => {
  if (name === 'react') return React
  throw new Error('unexpected require: ' + name)
})

const registered = {}
const cleanups = []
const ctx = {
  effect(fn) { const c = fn(); if (typeof c === 'function') cleanups.push(c) },
  locale: { register() { return () => {} } },
  theme: { overrideTokens() { return () => {} } },
  slots: {
    inject(name, cb) { return cb() },
    register(options, component) { registered[options.name] = component; return () => {} }
  }
}
mod.apply(ctx)
const Overlay = registered['shell.overlay']
const Badge = registered['conversation.composer.dock']
assert.equal(typeof Overlay, 'function')
assert.equal(typeof Badge, 'function')

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */
let passed = 0
function ok(name, fn) {
  return (async () => {
    try { await fn(); passed += 1; console.log('  ✓ ' + name) } catch (error) { console.error('  ✗ ' + name); throw error }
  })()
}
const oscCount = () => audio.oscillators.length
const lastFreqs = n => audio.oscillators.slice(-n).map(o => o.frequency.events[0]?.[1])

let session = { running: false, pendingInteraction: undefined }
let childStatus = null
const sessionsState = { byId: { s1: { id: 's1', retainedBy: { mainView: 1 } } } }
const overlayProps = {
  t: translate,
  useSessions: selector => selector(sessionsState),
  useSessionStatus: selector => selector(new Map([
    ['s1', session],
    ...(childStatus === null ? [] : [['s2', childStatus]])
  ])),
  useMediaQuery: () => false
}
const overlayEl = () => React.createElement(Overlay, overlayProps)

let renderer
let badgeRenderer
let badgePhase = 'idle'
let badgeDraftRev = 0
const badgeProps = { t: translate, useInput: selector => selector({ phase: badgePhase, draftRev: badgeDraftRev }) }

await act(async () => {
  renderer = TestRenderer.create(overlayEl())
})

const root = () => renderer.root
const byClass = name => root().findAll(n => n.props && n.props.className === name)
const botEl = () => root().find(n => n.props && n.props.className === 'astra-bot')

console.log('Astra sound UI wiring test')

await ok('bot exposes a localized, pressed sound toggle in its bubble header', async () => {
  const buttons = byClass('astra-bot__bubble-sound')
  assert.equal(buttons.length, 1, 'one sound toggle button')
  const button = buttons[0]
  assert.equal(button.props['aria-label'], 'Sound effects')
  assert.equal(button.props['aria-pressed'], true)
  assert.equal(button.props.title, 'Mute sound')
  assert.equal(button.props.type, 'button')
  const bubbleHead = byClass('astra-bot__bubble-head')[0]
  assert.ok(bubbleHead.findAllByType('button').length === 1, 'toggle lives inside bubble header')
  assert.equal(byClass('astra-bot__bubble-action').length, 1, 'existing combo button untouched')
  const paths = button.findAllByType('path')
  assert.ok(paths.length >= 2, 'speaker icon renders')
})

await ok('first gesture unlocks audio; clicking the robot plays immediate open and close cues', async () => {
  assert.equal(audio.contexts.length, 0, 'dormant before any gesture')
  windowMock.dispatch('pointerdown')
  assert.equal(audio.contexts.length, 1, 'pointerdown unlock creates context')
  const button = byClass('astra-bot__button')[0]
  let before = oscCount()
  await act(async () => { button.props.onClick({ detail: 1 }) })
  assert.equal(botEl().props['data-open'], 'true')
  assert.equal(oscCount() - before, 2, 'open cue schedules two tones immediately')
  assert.equal(root().findAll(n => n.props && n.props.className === 'astra-bot__spark').length, 10, 'single click spawns ten star sparks')
  assert.equal(byClass('astra-bot__ring').length, 3, 'three ripple rings are present')
  before = oscCount()
  await act(async () => { byClass('astra-bot__button')[0].props.onClick({ detail: 1 }) })
  assert.equal(botEl().props['data-open'], 'false')
  assert.equal(oscCount() - before, 2, 'close cue schedules two tones')
  await act(async () => { await new Promise(r => setTimeout(r, 950)) })
  assert.equal(root().findAll(n => n.props && n.props.className === 'astra-bot__spark').length, 0, 'sparks clean up after their animation')
})

await ok('sound toggle mutes (persists) and unmutes, updating aria state; muted clicks make no tones', async () => {
  let toggle = byClass('astra-bot__bubble-sound')[0]
  await act(async () => { toggle.props.onClick({ stopPropagation() {} }) })
  assert.equal(storage.get('astra-skin.sound'), 'off')
  toggle = byClass('astra-bot__bubble-sound')[0]
  assert.equal(toggle.props['aria-pressed'], false)
  assert.equal(toggle.props.title, 'Enable sound')
  const before = oscCount()
  await act(async () => { byClass('astra-bot__button')[0].props.onClick({ detail: 1 }) })
  assert.equal(oscCount(), before, 'muted robot click schedules nothing')
  await act(async () => { byClass('astra-bot__bubble-sound')[0].props.onClick({ stopPropagation() {} }) })
  assert.equal(storage.get('astra-skin.sound'), 'on')
  assert.equal(byClass('astra-bot__bubble-sound')[0].props['aria-pressed'], true)
  assert.ok(oscCount() > before, 'unmute acknowledgement tone played')
  await act(async () => { await new Promise(r => setTimeout(r, 80)) })
  const afterUnmute = oscCount()
  await act(async () => { byClass('astra-bot__button')[0].props.onClick({ detail: 1 }) })
  assert.ok(oscCount() > afterUnmute, 'robot click sounds again after unmute')
})

await ok('waiting and completion transitions fire their cues; working is quiet', async () => {
  let before = oscCount()
  session = { running: false, pendingInteraction: { kind: 'question' } }
  await act(async () => { renderer.update(overlayEl()) })
  assert.equal(botEl().props['data-state'], 'waiting')
  assert.equal(oscCount() - before, 2, 'waiting cue has two pings')
  assert.deepEqual(lastFreqs(2), [880, 1175])

  before = oscCount()
  session = { running: true }
  await act(async () => { renderer.update(overlayEl()) })
  assert.equal(botEl().props['data-state'], 'working')
  assert.equal(oscCount(), before, 'starting work is quiet (warp covers the launch)')

  before = oscCount()
  session = { running: false }
  await act(async () => { renderer.update(overlayEl()) })
  assert.equal(botEl().props['data-state'], 'done')
  assert.equal(oscCount() - before, 10, 'done cue: four bells (8 osc) + two sparkles')
  assert.ok(lastFreqs(10).includes(523.25), 'done cue starts on C5')
})

await ok('submitting from the composer emits launch: warp cue, launching state, warpfield', async () => {
  await act(async () => {
    badgeRenderer = TestRenderer.create(React.createElement(Badge, badgeProps))
  })
  const before = oscCount()
  badgePhase = 'sending'
  await act(async () => {
    badgeRenderer.update(React.createElement(Badge, badgeProps))
    await Promise.resolve()
  })
  assert.equal(botEl().props['data-launch'], 'true', 'launch animation activated')
  assert.ok(
    !byClass('astra-bot__bubble-status')[0].props.children.includes('Warp engaged'),
    'launch does not replace the status with launch copy'
  )
  assert.ok(
    !source.includes("[data-launch='true'] .astra-bot__bubble"),
    'launch no longer forces the bubble visible'
  )
  assert.ok(oscCount() - before >= 8, 'warp cue scheduled (bass + glide layers + bells)')
  const freqs = lastFreqs(oscCount() - before)
  assert.ok(freqs.some(f => f === 130), 'warp bass tone present')
})

await ok('showcase starts with an intro cue and stops with a closing cue', async () => {
  const action = byClass('astra-bot__bubble-action')[0]
  const before = oscCount()
  await act(async () => { action.props.onClick({ stopPropagation() {} }) })
  assert.equal(botEl().props['data-showcase'], 'true')
  assert.ok(
    byClass('astra-bot__bubble-status')[0].props.children.includes('Curious exploration'),
    'showcase shows the current joint-action name'
  )
  assert.equal(oscCount() - before, 5, 'showcaseStart = four notes + one sparkle')
  // stop through the same button after its label updates
  const stop = byClass('astra-bot__bubble-action')[0]
  const mid = oscCount()
  await act(async () => { stop.props.onClick({ stopPropagation() {} }) })
  assert.equal(botEl().props['data-showcase'], 'false')
  assert.equal(oscCount() - mid, 3, 'showcaseStop = three descending notes')
})

await ok('double-click keeps one click cue, skips the second, and adds the showcase intro', async () => {
  await act(async () => { await new Promise(r => setTimeout(r, 100)) })
  const button = byClass('astra-bot__button')[0]
  const before = oscCount()
  await act(async () => {
    button.props.onClick({ detail: 1 })
    button.props.onClick({ detail: 2 })
    button.props.onDoubleClick()
  })
  assert.equal(botEl().props['data-showcase'], 'true')
  assert.equal(oscCount() - before, 7, 'one 2-tone click cue + 5-tone showcase intro; second click muted')
  await act(async () => { await new Promise(r => setTimeout(r, 490)) })
  assert.equal(botEl().props['data-action'], 'curious')
  assert.ok(oscCount() - before > 7, 'first action has a cue after the intro')
})

await ok('the love action emits floating heart particles', async () => {
  // showcase started by the double-click above: combo 0 plays for ~6.3s, then combo 1 'love'
  let seen = false
  for (let i = 0; i < 50 && !seen; i += 1) {
    await act(async () => { await new Promise(r => setTimeout(r, 200)) })
    if (botEl().props['data-action'] === 'love') seen = true
  }
  assert.ok(seen, 'showcase reaches the love action')
  const hearts = root().findAll(n => typeof n.props?.className === 'string' && n.props.className.split(' ').includes('astra-bot__emote-item--heart'))
  assert.equal(hearts.length, 5, 'five hearts float on love')
})

await ok('idle calm pauses the robot after a quiet spell and any input wakes it', async () => {
  await act(async () => { byClass('astra-bot__bubble-action')[0].props.onClick({ stopPropagation() {} }) })
  assert.equal(botEl().props['data-showcase'], 'false')
  await act(async () => { await new Promise(r => setTimeout(r, 7500)) })
  assert.equal(botEl().props['data-calm'], 'true', 'calm after ~6s of no input')
  const beforeWake = oscCount()
  await act(async () => { windowMock.dispatch('pointermove') })
  assert.equal(botEl().props['data-calm'], 'false', 'any input wakes it')
  assert.equal(botEl().props['data-wake'], 'true', 'wake flicker is armed')
  assert.ok(oscCount() > beforeWake, 'wake cue plays on waking')
  await act(async () => { await new Promise(r => setTimeout(r, 7500)) })
  assert.equal(botEl().props['data-calm'], 'true', 'it rests again after another quiet spell')
  assert.equal(botEl().props['data-wake'], 'false', 'wake flicker has finished')
})

await ok('a state change wakes calm so done feedback and stars can animate', async () => {
  session = { running: true }
  await act(async () => { renderer.update(overlayEl()) })
  assert.equal(botEl().props['data-state'], 'working')
  assert.equal(botEl().props['data-calm'], 'false', 'starting work wakes the bot from calm')

  await act(async () => { await new Promise(r => setTimeout(r, 7500)) })
  assert.equal(botEl().props['data-calm'], 'true', 'calm again after another quiet spell')

  session = { running: false }
  await act(async () => { renderer.update(overlayEl()) })
  assert.equal(botEl().props['data-state'], 'done')
  assert.equal(botEl().props['data-calm'], 'false', 'done wakes the bot so its feedback animates')
  const stars = root().findAll(n => typeof n.props?.className === 'string' && n.props.className.split(' ').includes('astra-bot__emote-item--star'))
  assert.equal(stars.length, 6, 'done shows six star emotes')
})

await ok('typing makes A7 watch the composer and play a playful action', async () => {
  session = { running: true }
  await act(async () => { renderer.update(overlayEl()) })
  assert.equal(botEl().props['data-state'], 'working')
  assert.equal(botEl().props['data-typing'], 'false')

  documentMock.activeElement = { closest: selector => (selector === '.JZLxKW_card' ? {} : null) }
  badgeDraftRev += 1
  await act(async () => {
    badgeRenderer.update(React.createElement(Badge, badgeProps))
    await Promise.resolve()
  })
  assert.equal(botEl().props['data-typing'], 'true', 'editing the composer flips the typing state')
  await act(async () => { await new Promise(r => setTimeout(r, 300)) })
  assert.ok(
    ['peek', 'curious', 'wink', 'giggle', 'glance', 'bounce'].includes(botEl().props['data-action']),
    'typing triggers a playful action'
  )

  badgeDraftRev += 1
  await act(async () => {
    badgeRenderer.update(React.createElement(Badge, badgeProps))
    await Promise.resolve()
  })
  await act(async () => { await new Promise(r => setTimeout(r, 1550)) })
  assert.equal(botEl().props['data-typing'], 'false', 'the gaze relaxes after a quiet spell')
  documentMock.activeElement = null
  assert.ok(source.includes("[data-typing='true'] .astra-bot__eyeball"), 'typing amplifies the gaze')
})

await ok('a long quiet spell lets A7 get bored and doze off', async () => {
  let waited = 0
  while (botEl().props['data-calm'] !== 'true' && waited < 9000) {
    await act(async () => { await new Promise(r => setTimeout(r, 400)) })
    waited += 400
  }
  assert.equal(botEl().props['data-calm'], 'true', 'A7 rests after a quiet spell')

  let bored = 0
  while (botEl().props['data-bored'] === 'false' && bored < 7000) {
    await act(async () => { await new Promise(r => setTimeout(r, 400)) })
    bored += 400
  }
  assert.equal(botEl().props['data-bored'], 'doze', 'the first bored scene is a doze')
  assert.equal(botEl().props['data-action'], 'sleepy', 'the doze scene plays sleepy')
})

await ok('a manual shot sounds at launch and impact, with mute guarding both', async () => {
  await act(async () => { windowMock.dispatch('pointermove') })
  const fire = () => byClass('astra-bot__bubble-volley')[0].props.onClick({stopPropagation() {}})
  await act(async () => { fire() })
  const attack = () => byClass('astra-bot__weapon-reticle')[0].props.onAnimationStart()
  const impact = () => byClass('astra-bot__weapon-impact')[0].props.onAnimationStart()
  const before = oscCount()
  attack()
  const mid = oscCount()
  assert.ok(mid > before)
  impact()
  assert.ok(oscCount() > mid)
  await act(async () => { fire() })
  await act(async () => { byClass('astra-bot__bubble-sound')[0].props.onClick({stopPropagation() {}}) })
  await act(async () => { await new Promise(r => setTimeout(r, 100)) })
  const muted = oscCount()
  attack()
  impact()
  byClass('astra-comet')[0].props.onAnimationIteration({animationName: 'astra-pass'})
  assert.equal(oscCount(), muted)
  await act(async () => { byClass('astra-bot__bubble-sound')[0].props.onClick({stopPropagation() {}}) })
  const restored = oscCount()
  byClass('astra-comet')[0].props.onAnimationStart({animationName: 'astra-pass'})
  assert.ok(oscCount() > restored)
})

await ok('reduced motion leaves auto-combo action cues silent', async () => {
  const cleanups2 = []
  await act(async () => { renderer.unmount() })
  const before = oscCount()
  const rmProps = { ...overlayProps, useMediaQuery: () => true }
  await act(async () => { renderer = TestRenderer.create(React.createElement(Overlay, rmProps)) })
  assert.equal(byClass('astra-bot__bubble-sound').length, 1, 'toggle still present under reduced motion')
  await act(async () => { await new Promise(r => setTimeout(r, 60)) })
  assert.equal(oscCount(), before, 'no automatic cue is scheduled under reduced motion')
  await act(async () => { renderer.unmount() })
  badgeRenderer && (await act(async () => { badgeRenderer.unmount() }))
  for (const cleanup of cleanups) cleanup()
  void cleanups2
})

await ok('joint actions are named, complete and use every bot action', async () => {
  const start = source.indexOf('    const BOT_COMBOS = [')
  const end = source.indexOf('\n    ]', start)
  assert.ok(start > 0 && end > start, 'BOT_COMBOS block present')
  const combos = new Function('return ' + source.slice(start + '    const BOT_COMBOS = '.length, end + '\n    ]'.length))()
  const actions = [...source.matchAll(/\['(\w+)', \d+\]/g)].map(m => m[1])
  assert.equal(combos.length, 12, '12 named joint actions')
  assert.equal(new Set(combos.map(c => c.label)).size, 12, 'joint-action labels unique')
  for (const combo of combos) {
    assert.ok(Array.isArray(combo.steps) && combo.steps.length >= 2, `joint action ${combo.label} chains actions`)
    assert.equal(new Set(combo.steps).size, combo.steps.length, `joint action ${combo.label} has no repeated step`)
    for (const step of combo.steps) assert.ok(actions.includes(step), `step ${step} is a known action`)
    assert.ok(LOCALES.en[combo.label], `English name for ${combo.label}`)
    assert.ok(LOCALES.zh[combo.label], `Chinese name for ${combo.label}`)
  }
  assert.deepEqual(
    [...new Set(combos.flatMap(c => c.steps))].sort(),
    [...actions].sort(),
    'all 25 actions appear in at least one joint action'
  )
})

await ok('far hops have several travel effects', async () => {
  for (const mode of ['jet', 'sputter', 'wormhole', 'ship', 'blink', 'warp']) {
    assert.ok(source.includes("data-travel='" + mode + "'"), `travel mode ${mode} has CSS`)
  }
  assert.ok(source.includes("className: 'astra-bot__wormhole'"), 'wormhole element is rendered')
  assert.ok(source.includes("className: 'astra-bot__ship'"), 'saucer element is rendered')
})

await ok('the space-battle armory holds 20+ distinct skills', async () => {
  const start = source.indexOf('    const BOT_ARSENAL = [')
  const end = source.indexOf('\n    ]', start)
  assert.ok(start > 0 && end > start, 'BOT_ARSENAL block present')
  const arsenal = new Function('return ' + source.slice(start + '    const BOT_ARSENAL = '.length, end + '\n    ]'.length))()
  assert.ok(arsenal.length >= 20, `at least 20 skills (got ${arsenal.length})`)
  assert.equal(new Set(arsenal.map(a => a.id)).size, arsenal.length, 'skill ids unique')
  assert.equal(new Set(arsenal.map(a => a.name)).size, arsenal.length, 'skill names unique')
  const kinds = new Set(arsenal.map(a => a.kind))
  assert.ok(kinds.size >= 6, 'several effect families')
  for (const skill of arsenal) {
    assert.ok(skill.ms >= 800 && skill.ms <= 2000, `${skill.id} has a bounded duration`)
    assert.ok(source.includes('astra-bot__weapon--' + skill.kind), `${skill.kind} has CSS`)
  }
  assert.ok(source.includes("className: 'astra-bot__weapon "), 'weapon overlay is rendered')
  assert.ok(source.includes("className: 'astra-bot__bubble-volley'"), 'bubble has an armory trigger')
})

await ok('live subagents deploy a mini A7 crew on a carrier and recall them on completion', async () => {
  session = { running: false, pendingInteraction: undefined }
  childStatus = { running: true, pendingInteraction: undefined }
  sessionsState.byId.s2 = {
    id: 's2',
    parentId: 's1',
    origin: 'subagent',
    displayTitle: '子任务 Alpha',
    running: true
  }
  await act(async () => { renderer = TestRenderer.create(overlayEl()) })
  assert.equal(byClass('astra-mini').length, 1, 'one mini A7 per live subagent')
  assert.equal(byClass('astra-mini')[0].props.title, '子任务 Alpha')
  assert.equal(byClass('astra-mini')[0].props['data-state'], 'working')
  assert.equal(botEl().props['data-crew'], 'true')
  assert.equal(byClass('astra-carrier').length, 1, 'carrier is shown')
  assert.equal(byClass('astra-crew')[0].props['data-phase'], 'deploy')
  assert.ok(byClass('astra-crew__link').length === 1, 'crew link is drawn')

  childStatus = { running: true, pendingInteraction: { kind: 'question' } }
  await act(async () => { renderer.update(overlayEl()) })
  assert.equal(byClass('astra-mini')[0].props['data-state'], 'waiting', 'waiting child turns amber')

  childStatus = { running: false, pendingInteraction: undefined }
  sessionsState.byId.s2.running = false
  sessionsState.byId.s2.projectionValues = { subagentTiming: { lastTurnCompleted: true } }
  await act(async () => { renderer.update(overlayEl()) })
  assert.equal(byClass('astra-mini').length, 1, 'completed mini lingers for its recall animation')
  assert.equal(byClass('astra-mini')[0].props['data-ghost'], 'true')
  assert.equal(byClass('astra-mini')[0].props['data-state'], 'done')
  assert.equal(byClass('astra-crew')[0].props['data-phase'], 'return')

  await act(async () => { await new Promise(r => setTimeout(r, 2500)) })
  assert.equal(byClass('astra-mini').length, 0, 'ghost returns to the carrier and is gone')
  assert.equal(botEl().props['data-crew'], 'false')

  delete sessionsState.byId.s2
  childStatus = null
  await act(async () => { renderer.unmount() })
  renderer = null
})

await ok('a full formation keeps five distinct positions and counts additional agents', async () => {
  const byId = { ...sessionsState.byId }
  for (let i = 0; i < 7; i++) {
    const id = 'worker-' + i
    byId[id] = { id, parentId: 's1', origin: 'subagent', running: true, retainedBy: {} }
  }
  const props = { ...overlayProps, useSessions: select => select({ byId }) }
  await act(async () => { renderer = TestRenderer.create(React.createElement(Overlay, props)) })
  const positions = byClass('astra-mini').map(node => {
    const style = node.props.style
    return [parseFloat(style['--crew-x']), parseFloat(style['--crew-y'])]
  })
  assert.equal(positions.length, 5)
  assert.equal(byClass('astra-crew__more')[0].props.children, '+2')
  positions.forEach(([x, y], index) => {
    for (const [otherX, otherY] of positions.slice(index + 1)) {
      assert.ok(Math.hypot(x - otherX, y - otherY) >= 54, 'mini halos have clearance')
    }
  })
  await act(async () => { renderer.unmount() })
})

console.log(`\n${passed} UI wiring checks passed.`)
