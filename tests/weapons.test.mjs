import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')
const source = read('../src/weapons.js')
const draw = new Function('"use strict";\n' + source + '\nreturn drawWeaponShot')()
const client = read('../client.js')
const specs = client.match(/const BOT_ARSENAL = (\[[\s\S]*?\n\s*\])/)
assert.ok(specs, 'client weapon manifest exists')
const weapons = new Function('return ' + specs[1])()
const timings = { beam: 320, missile: 800, drone: 740, burst: 500, void: 570, ring: 480, ward: 470, ghost: 450 }

// Record geometry in the local firing frame, excluding paint and hue. An accidental
// palette swap with identical flight geometry must not count as a unique attack.
function frame(shot, elapsed) {
  const operations = []
  let depth = 0
  function record(name, ...values) {
    assert.ok(values.every(Number.isFinite), `${shot.id} ${name} finite at ${elapsed}`)
    operations.push([name,...values])
  }
  const ctx = {
    save() { depth++ },
    restore() { assert.ok(depth > 0); depth-- },
    set globalAlpha(a) { assert.ok(a >= 0 && a <= 1, `opacity ${a}`) },
    createRadialGradient(...args) {
      record('glow', ...args)
      return { addColorStop() {} }
    }
  }
  for (const name of ['translate','rotate','scale','beginPath','closePath','moveTo','lineTo','ellipse','arc','fillRect','stroke','fill']) {
    ctx[name] = (...args) => record(name,...args)
  }
  draw(ctx, shot, elapsed)
  assert.equal(depth, 0, 'canvas transforms restored')
  return operations
}

assert.equal(weapons.length, 28)
const signatures = new Set()
for (const spec of weapons) {
  const hit = timings[spec.kind]
  const shot = { ...spec, x: 812, y: 512, dx: -400, dy: -300, hit }
  const flight = frame(shot, hit*.67)
  assert.deepEqual(flight, frame(shot, hit*.67), `${spec.id} stable frame`)
  signatures.add(JSON.stringify(flight))
  if (spec.id === 'cannon') {
    const coreX = fraction => frame(shot, hit * fraction).findLast(op => op[0] === 'glow')[1]
    assert.equal(coreX(.5), 130, 'portal entry at 26% of the route')
    assert.ok(coreX(.501) > 370 && coreX(.501) < 371, 'exit skips the middle of the route')
  }
  for (const [dx,dy] of [[-400,-300], [0,180], [190,0], [960,-640]]) {
    const aimed = { ...shot, dx, dy }
    const range = Math.hypot(dx,dy)
    const hitFlash = ops => ops.some(([name,x,y,, , ,r]) => name === 'glow' && x === 0 && y === 0 && r === 48)
    assert.equal(frame(aimed, -1).length, 0)
    assert.equal(frame(aimed, spec.ms).length, 0)
    assert.equal(hitFlash(frame(aimed, hit-.01)), false, `${spec.id} no early impact`)
    const atHit = frame(aimed, hit)
    assert.deepEqual(atHit.slice(0,2), [['translate', shot.x, shot.y], ['rotate', Math.atan2(dy,dx)]])
    assert.equal(hitFlash(atHit), true, `${spec.id} flash on exact beat`)
    assert.ok(atHit.some(([name,x,y]) => name === 'translate' && x === range && y === 0))
    for (const ms of [0, hit*.02, hit*.5, hit*.999, hit+50, spec.ms-1]) {
      assert.ok(frame(aimed, ms).length > 10, `${spec.id} visible at ${ms}ms`)
    }
  }
}
assert.equal(signatures.size, weapons.length, 'all 28 flight patterns differ without colors')
console.log('28 distinct trajectories, 4 aim vectors each: deterministic flight, hit timing, cleanup passed')
