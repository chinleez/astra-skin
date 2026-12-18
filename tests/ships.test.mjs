import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { test } from 'node:test'

const source = readFileSync(new URL('../src/ships.js', import.meta.url), 'utf8')
const { drawFleet, drawShip } = new Function(`'use strict';\n${source}\nreturn { drawFleet, drawShip }`)()
const all = ['flagship','carrier','cruiser','scout','fighter','ark','station']

function context() {
  const stack = [], paths = [], colors = new Set(), moves = []
  const finite = (...args) => assert.ok(args.every(Number.isFinite))
  return {
    stack, paths, colors, moves, globalAlpha: .87,
    save() { stack.push(this.globalAlpha) },
    restore() { assert.ok(stack.length); this.globalAlpha = stack.pop() },
    translate(x,y) { finite(x,y); moves.push([x,y]) },
    rotate: finite, scale: finite,
    createLinearGradient(...values) { finite(...values); return { addColorStop() {} } },
    beginPath() { paths.push([]) },
    moveTo(x,y) { finite(x,y); paths.at(-1).push([x,y]) },
    lineTo(x,y) { this.moveTo(x,y) },
    arc(x,y,r,a,b) { finite(x,y,r,a,b); assert.ok(r > 0) },
    closePath() {}, stroke() {},
    fill() {
      assert.ok(this.globalAlpha > 0 && this.globalAlpha <= .87)
      assert.ok(this.fillStyle)
      if (typeof this.fillStyle === 'string') colors.add(this.fillStyle)
    }
  }
}

test('six hulls and station have distinct projected silhouettes, moving facets and directional shading', () => {
  const shapes = new Set()
  for (const id of all) {
    const view = context(), rolled = context(), turned = context()
    drawShip(view,id,80,100,90,0,.1,1)
    drawShip(rolled,id,80,100,90,0,.8,1)
    drawShip(turned,id,80,100,90,Math.PI,.1,1)
    assert.ok(view.paths.length > 10 && view.colors.size > 4, id)
    assert.notDeepEqual(view.paths,rolled.paths,id)
    assert.notDeepEqual(view.colors,turned.colors,id)
    assert.equal(view.stack.length,0)
    shapes.add(JSON.stringify(view.paths))
  }
  assert.equal(shapes.size,all.length)
})

test('fleet stays in side lanes and reports each primary vessel at most once per frame', () => {
  for (const [w,h] of [[1920,1080],[1024,768],[320,680],[400,260]]) {
    for (const time of [0,3,9.7,20,42,175,1e6]) {
      const ctx = context(), reports = new Set()
      drawFleet(ctx,w,h,time,1,(id,x,y) => {
        assert.ok(all.includes(id) && !reports.has(id))
        reports.add(id)
        assert.ok(x >= 0 && x <= w && y > 0 && y < h)
        assert.ok(x < .31*w || x > .69*w)
        assert.ok(ctx.moves.some(([a,b]) => a === x && b === y))
      })
      if (w < 560 || h < 350) assert.equal(reports.size, 0)
      assert.equal(ctx.stack.length,0)
      assert.equal(ctx.globalAlpha,.87)
    }
  }
})

test('right lane approaches, passes and recedes with empty intervals between flights', () => {
  const seen = new Set()
  const sample = t => {
    const ctx = context(), right = []
    drawFleet(ctx,1920,1080,t,1,(id,x,y,pass) => {
      seen.add(id)
      if (x > 960) right.push(pass)
    })
    assert.ok(right.length <= 1)
    if (!right.length) assert.ok(ctx.moves.every(([x]) => x < 960))
    return right[0]
  }
  for (const [start, duration] of [[0,10],[17,5],[30,12],[48,8]]) {
    const [a,b,c] = [.1,.5,.9].map(p => sample(start+duration*p))
    assert.ok(b.length > 4*Math.max(a.length,c.length))
    assert.ok(b.alpha > 2*Math.max(a.alpha,c.alpha))
    assert.notEqual(b.reverse,sample(start+duration*.5+65).reverse)
    for (let gap=0;gap<6;gap++) assert.equal(sample(start+duration+gap),undefined)
  }
  for (const [start, duration] of [[8,10],[24,6],[39,11]]) {
    const leftAt = t => {
      const ctx = context(), left = []
      drawFleet(ctx,1920,1080,t,1,(id,x,y,pass) => {
        seen.add(id)
        if (x < 960) left.push(pass)
      })
      assert.ok(left.length <= 1)
      return left[0]
    }
    const [a,b,c] = [.1,.5,.9].map(p => leftAt(start+duration*p))
    assert.ok(b.length > 4*Math.max(a.length,c.length))
    assert.ok(b.alpha > 2*Math.max(a.alpha,c.alpha))
    for (let gap=0;gap<6;gap++) assert.equal(leftAt(start+duration+gap),undefined)
  }
  assert.deepEqual(seen,new Set(all))
})

test('low quality cuts draw calls and narrow views avoid capital ships', () => {
  const rich = context(), cheap = context(), small = context()
  const closestApproach = 41
  drawFleet(rich,1680,940,closestApproach,1)
  drawFleet(cheap,1680,940,closestApproach,0)
  drawFleet(small,340,570,closestApproach,1)
  assert.ok(cheap.paths.length < rich.paths.length/2)
  assert.ok(small.paths.length < cheap.paths.length)
  assert.ok(rich.moves.length > cheap.moves.length)
})

test('zero-sized frames, nonfinite input and unknown models are skipped', () => {
  const ctx = context()
  drawFleet(ctx,0,720,0,1)
  drawFleet(ctx,1280,720,NaN,1)
  drawShip(ctx,'missing',1,1,50)
  drawShip(ctx,'ark',1,1,0)
  assert.equal(ctx.paths.length,0)
})
