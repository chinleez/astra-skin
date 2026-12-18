import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../src/events.js', import.meta.url), 'utf8')
const { drawEncounter, EXPEDITION_EVENTS: events } = new Function('drawShip',
  `'use strict'; ${source}\nreturn {drawEncounter, EXPEDITION_EVENTS}`
)((ctx, id, ...args) => {
  assert.ok(['flagship','carrier','cruiser','scout','fighter','ark','station'].includes(id))
  assert.equal(args.length, 6)
  ctx.record('ship:' + id, args)
})

// Observe Canvas calls only. No DOM, wall clock, GPU or renderer needed.
function frame(event, p, size = 270) {
  const calls = [], stack = []
  const canvas = {
    globalAlpha: .71,
    save() { stack.push(this.globalAlpha) },
    restore() { assert.ok(stack.length); this.globalAlpha = stack.pop() },
    record(name, args) {
      assert.ok(args.every(Number.isFinite), `${event.id} ${p} ${name} ${args}`)
      assert.ok(this.globalAlpha >= 0 && this.globalAlpha <= .71)
      calls.push([name, this.globalAlpha, ...args])
    },
    createLinearGradient(...args) {
      this.record('gradient', args)
      return { addColorStop(t, color) {
        assert.ok(t >= 0 && t <= 1)
        assert.match(color, /^#[0-9a-f]{6}([0-9a-f]{2})?$/i)
      } }
    },
    createRadialGradient(...args) {
      assert.ok(args[2] >= 0 && args[5] > 0)
      return this.createLinearGradient(...args)
    },
    ellipse(...args) {
      assert.ok(args[2] >= 0 && args[3] >= 0)
      this.record('ellipse',args)
    }
  }
  for (const method of ['beginPath','closePath','moveTo','lineTo','quadraticCurveTo','bezierCurveTo','translate','rotate','scale','stroke','fill']) {
    canvas[method] = (...args) => canvas.record(method, args)
  }
  drawEncounter(canvas, event, 350, 210, size, p, p*event.duration)
  assert.equal(canvas.globalAlpha, .71)
  assert.equal(stack.length, 0)
  return calls
}

assert.equal(events.length, 24)
assert.deepEqual(events.filter(e => ['echo','veil'].includes(e.id)).map(e => e.name), ['深空回响','幽光星云'])
assert.equal(new Set(events.map(e => e.id)).size, 24)
assert.equal(new Set(events.map(e => e.name)).size, 24)
assert.equal(new Set(events.map(e => e.kind)).size, 6)
const peaks = new Set()
for (const event of events) {
  assert.ok(event.duration >= 6 && event.duration <= 11)
  assert.equal(event.peak, .55)
  for (const p of [-.1, 0, 1, 1.1]) assert.deepEqual(frame(event, p), [])
  assert.deepEqual(frame(event, .35, 0), [])
  for (let n = 1; n < 100; n++) {
    const calls = frame(event, n/100, n%2 ? 135 : 300)
    // A few entrances and exits have empty lead-ins / tails during the fade.
    if (n >= 10 && n <= 89) assert.ok(calls.some(([key,alpha]) => alpha > 0 && (key === 'stroke' || key === 'fill' || key.startsWith('ship:'))), `${event.id} frame ${n}`)
  }
  const peak = frame(event, event.peak)
  assert.deepEqual(frame(event, event.peak), peak)
  peaks.add(JSON.stringify(peak))
}
assert.equal(peaks.size, events.length)
const escort = events.find(e => e.id === 'escort')
const ships = p => frame(escort, p).filter(([key]) => key.startsWith('ship:'))
assert.deepEqual(ships(.1).map(call => call[0]), ['ship:ark','ship:fighter','ship:fighter'])
assert.ok(ships(.5)[1][2] > ships(.5)[0][2], 'fighters break ahead of ark')
assert.ok(frame(escort,.56).filter(([key]) => key === 'stroke').length > 26, 'asteroid fragments after interception')
assert.deepEqual(ships(.96), [], 'convoy cleared the gate')
console.log('24 distinct deep-space encounters, 2376 sampled frames and escort choreography passed')
