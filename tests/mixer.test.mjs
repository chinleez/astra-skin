import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const fragment = readFileSync(new URL('../src/mixer.js', import.meta.url), 'utf8')
const instantiate = new Function('audio', 'master', 'noiseBuffer', 'document', 'enabled', 'installed', 'unlocked',
  `'use strict';\n${fragment}\nreturn { sceneAudio, duckScene, stopScene }`)

function param() {
  const events = []
  const schedule = (value, time) => {
    assert.ok(Number.isFinite(value) && Number.isFinite(time) && time >= 0)
    events.push({ value, time })
  }
  return {
    value: 1, events, setValueAtTime: schedule, linearRampToValueAtTime: schedule,
    exponentialRampToValueAtTime(value, time) { assert.ok(value > 0); schedule(value, time) },
    cancelAndHoldAtTime(time) { events.splice(0, events.length, ...events.filter(e => e.time < time)) }
  }
}

function mixer({ stereo = true, enabled = true, unlocked = true } = {}) {
  const nodes = [], sources = [], pans = [], filters = []
  const master = { gain: param() }
  const document = { hidden: false }
  function node(props) {
    const n = { connect(out) { this.out = out }, disconnect() { this.out = null }, ...props }
    nodes.push(n)
    return n
  }
  function source(props) {
    const n = node({ ...props, start(at) { this.begin = at }, stop(at = 0) { this.end = at } })
    sources.push(n)
    return n
  }
  const audio = {
    currentTime: 2, state: 'running',
    createGain: () => node({ gain: param() }),
    createOscillator: () => source({ frequency: param() }),
    createBufferSource: () => source({}),
    createBiquadFilter() {
      const filter = node({ frequency: param(), Q: param() })
      filters.push(filter)
      return filter
    },
    createStereoPanner: stereo ? () => {
      const pan = param()
      pans.push(pan)
      return node({ pan })
    } : undefined
  }
  return { audio, master, document, nodes, sources, pans, filters,
    ...instantiate(audio, master, {}, document, enabled, true, unlocked) }
}

const events = 'eclipse meteors flare nova lens rift wormhole blackhole cargo docking jump train patrol escort salvo battle whale jelly swarm bloom wreck beacon ruins landing'.split(' ')
test('all 24 events have distinct bounded scores at the three scene beats', () => {
  const signatures = new Set()
  for (const name of events) {
    const m = mixer()
    assert.equal(typeof m.sceneAudio(name, -.6, .3, 10), 'function', name)
    assert.ok(m.sources.length >= 3 && m.sources.length <= 6)
    for (const beat of [.12, .55, .84]) {
      assert.ok(m.sources.some(s => Math.abs(s.begin - 2.018 - beat * 10) < .001))
    }
    signatures.add(JSON.stringify(m.sources.map(s => (s.frequency ?? s.out.frequency).events)))
    for (const s of m.sources) {
      assert.ok(s.end > s.begin && s.end < 12.04)
      s.onended()
    }
    assert.equal(m.nodes.filter(n => n.out).length, 1, 'only ambient bus remains')
    assert.equal(typeof m.sceneAudio(name), 'function', 'natural completion releases slot')
    m.stopScene()
    assert.ok(m.nodes.every(n => !n.out))
  }
  assert.equal(signatures.size, 24)
})

test('flyby crosses both directions, recedes in pitch and rolls off at a distance', () => {
  const near = mixer(), far = mixer()
  near.sceneAudio('flyby', -1, 0, 2)
  far.sceneAudio('flyby', 1, 1, 2)
  assert.ok(near.pans[0].events[0].value < 0 && near.pans[0].events.at(-1).value > 0)
  assert.ok(far.pans[0].events[0].value > 0 && far.pans[0].events.at(-1).value < 0)
  const pitch = near.sources[0].frequency.events
  assert.ok(pitch[0].value > pitch.at(-1).value)
  assert.ok(near.filters[0].frequency.value > far.filters[0].frequency.value)
  assert.ok(near.nodes[1].gain.value > far.nodes[1].gain.value)
  const mono = mixer({ stereo: false })
  assert.equal(typeof mono.sceneAudio('flyby', Infinity, NaN, -1), 'function')
})

test('mechanisms duck only ambience, restore it, and replace previous launch', () => {
  const m = mixer()
  m.sceneAudio('whale')
  const count = m.sources.length
  for (const name of ['deploy', 'recall', 'dock']) {
    assert.equal(typeof m.sceneAudio(name, .2, .2, 2.4), 'function')
    const active = m.sources.filter(n => n.end > 0)
    assert.equal(active.length, count + 7)
    assert.ok(active.slice(count).every(n => n.end <= 4.43))
    m.audio.currentTime += .01
  }
  m.duckScene()
  assert.deepEqual(m.nodes[0].gain.events.slice(-3).map(e => e.value), [.19, .19, 1])
  assert.deepEqual(m.master.gain.events, [])
  m.stopScene()
  m.stopScene()
  assert.ok(m.sources.every(n => !n.end && n.onended === null))
})

test('muted, locked, hidden and suspended scenes do not allocate nodes', () => {
  const hidden = mixer(), suspended = mixer()
  hidden.document.hidden = true
  suspended.audio.state = 'suspended'
  for (const m of [hidden, suspended, mixer({ enabled: false }), mixer({ unlocked: false })]) {
    m.sceneAudio('flare')
    m.sceneAudio('deploy')
    assert.equal(m.nodes.length, 0)
  }
})

test('concurrency cap, stale cancellation and unknown names', () => {
  const m = mixer()
  m.sceneAudio('unknown')
  assert.equal(m.nodes.length, 0)
  const cancel = m.sceneAudio('lens')
  m.sceneAudio('flare')
  m.sceneAudio('train')
  assert.equal(m.sceneAudio('lens'), undefined)
  assert.equal(m.sceneAudio('nova'), undefined)
  cancel()
  const stop = m.sceneAudio('lens')
  cancel()
  assert.equal(m.sceneAudio('lens'), undefined)
  stop()
  assert.equal(typeof m.sceneAudio('nova'), 'function')
})
