import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'

const code = readFileSync(new URL('../src/sky.js', import.meta.url), 'utf8')
const createDeepSky = new Function(`"use strict"; ${code}\nreturn createDeepSky`)()

function surface(failure) {
  const resources = new Set()
  const calls = []
  const allocate = () => {
    const id = {}
    resources.add(id)
    return id
  }
  const release = id => assert.ok(resources.delete(id), 'release each GPU resource once')
  const canvas = { width: 0, height: 0, getContext: name => name === 'webgl' ? gl : null }
  const gl = {
    POINTS: 0, TRIANGLE_STRIP: 5, VERTEX_SHADER: 1, FRAGMENT_SHADER: 2,
    get drawingBufferWidth() { return canvas.width },
    get drawingBufferHeight() { return canvas.height },
    isContextLost() { return this.lost === true },
    getParameter: () => 4096,
    createProgram: allocate, createShader: allocate, createTexture: allocate,
    createBuffer: failure === 'buffer' ? () => null : allocate,
    deleteProgram: release, deleteShader: release, deleteTexture: release, deleteBuffer: release,
    shaderSource() {}, attachShader() {}, compileShader() {}, linkProgram() {},
    getShaderParameter: () => failure !== 'compile', getProgramParameter: () => failure !== 'link',
    getShaderInfoLog: () => 'compile', getProgramInfoLog: () => 'link',
    bindAttribLocation() {}, getUniformLocation: (_, name) => name, useProgram() {},
    uniform4f() {}, uniform3f: (...args) => calls.push(args),
    bindBuffer() {}, bufferData() {}, activeTexture() {}, bindTexture() {},
    texImage2D() {}, texParameteri() {}, enableVertexAttribArray() {}, vertexAttribPointer() {},
    viewport() {}, disable() {}, enable() {}, blendFunc() {}, scissor: (...args) => calls.push(['clip', ...args]),
    drawArrays: (mode, _, count) => calls.push([mode, count])
  }
  return { canvas, gl, resources, calls }
}

test('sky is optional and rolls back partial initialization', () => {
  assert.equal(createDeepSky({ getContext: () => null }), null)
  assert.equal(createDeepSky({ getContext() { throw new Error('blocked') } }), null)
  for (const failure of ['compile', 'link', 'buffer']) {
    const { canvas, resources } = surface(failure)
    assert.equal(createDeepSky(canvas), null)
    assert.equal(resources.size, 0)
  }
})

test('shared clock drives cloud, star and planet passes within the pixel budget', () => {
  const { canvas, calls, resources } = surface()
  const sky = createDeepSky(canvas)
  assert.equal(sky.draw(0, 1080, 0), false)
  assert.equal(sky.draw(3840, 2160, 42, .25, -.5, 1), true)
  assert.ok(canvas.width * canvas.height <= 2600000)
  assert.deepEqual(calls.filter(c=>c[0]!=='clip'), [['clock', 42, .25, .5], [5,4], [5,4], ['clock', 42, .25, .5], [0,4400], ['clock', 42, .25, .5], [5,4]])
  calls.length = 0
  assert.equal(sky.draw(3840, 2160, 43, 0, 0, 0), true)
  assert.ok(canvas.width * canvas.height <= 950000)
  assert.deepEqual(calls[6], [0,1650])
  for (const time of [57, 65, 74, 76]) {
    calls.length = 0
    sky.draw(1920,1080,time)
    assert.equal(calls.length, time < 75 ? 7 : 9, 'only the planet pass disappears during the gap')
    const pixels = calls.filter(c => c[0] === 'clip').reduce((sum,c) => sum+c[3]*c[4],0)
    assert.ok(pixels > 0 && pixels < canvas.width*canvas.height*.30)
  }
  calls.length = 0
  assert.equal(sky.draw(480, 780, 44), true)
  assert.equal(calls.length, 4, 'narrow screens omit the planet')
  sky.dispose()
  sky.dispose()
  assert.equal(resources.size, 0)
  assert.equal(sky.draw(1920, 1080, 45), false)
})

test('lost context signals fallback without further drawing', () => {
  const { canvas, gl, calls, resources } = surface()
  const sky = createDeepSky(canvas)
  gl.lost = true
  assert.equal(sky.draw(1200, 800, 3), false)
  assert.equal(calls.length, 0)
  sky.dispose()
  assert.equal(resources.size, 0)
})
