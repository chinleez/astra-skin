import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const source = ['events','expedition'].map(file => readFileSync(new URL(`../src/${file}.js`, import.meta.url), 'utf8')).join('\n')
function fixture(gpu = null, fleet = () => {}) {
  const doc = Object.assign(new EventTarget(), { hidden: false, body: { hasAttribute: () => true } })
  const win = Object.assign(new EventTarget(), {innerWidth: 1920, innerHeight: 1000})
  const listeners = [], frames = new Map(), scenes = [], cues = []
  let count = 0, time = 0
  const ctx = { clearRect(){}, setTransform(){}, save(){}, translate(){}, restore(){} }
  const surface = Object.assign(new EventTarget(), { getContext: () => ctx, removeAttribute(){}, setAttribute(){} })
  const background = Object.assign(new EventTarget(), {hidden:true})
  const refs = [background,surface,surface]
  const React = {
    useState: () => [false,()=>{}], useRef: () => ({current:refs.shift()}),
    useLayoutEffect: fn => { const cleanup = fn(); if (cleanup) listeners.push(cleanup) }, useEffect: fn => listeners.push(fn())
  }
  const mission = {current: {onScene: e => scenes.push(e)}}
  const sound = {scene: name => {cues.push(name);return () => cues.push('stop')}, play: name => { cues.push(name); return () => cues.push('cancel') }}
  const api = new Function('window','document','React','requestAnimationFrame','cancelAnimationFrame','astraSound','createDeepSky','drawFleet','performance','drawWeaponShot',source + '\nconst BOT_WEAPON_CUES={beam:"beamImpact"},h=()=>{}; drawEncounter = () => {}; return { encounterDeck, encounterLayout, useExpedition, AstraShot }')(
    win,doc,React, f => {frames.set(++count,f);return count}, id=>frames.delete(id),sound,()=>gpu,fleet, {now:()=>time},()=>{})
  const tick = ms => { time += ms; for(const [id,f] of [...frames]) {frames.delete(id);f(time)} }
  return {api,mission,win,doc,background,frames,tick,scenes,cues,ctx,cleanup:()=>listeners.forEach(fn=>fn?.())}
}
test('idle sky decouples from foreground traffic and empty frames stay clean', () => {
  let skies=0, traffic=0, clears=0
  const gpu = {draw(){ skies++; return true }, dispose(){}}
  const {api,mission,win,ctx,tick,cleanup} = fixture(gpu, () => ++traffic <= 2)
  ctx.clearRect = () => clears++
  win.innerHeight = 1080
  api.useExpedition({state:'idle', fleet:true, mission})
  for(let i=0; i<3900; i++) tick(1000/60)
  assert.equal(traffic,1950)
  assert.equal(skies,650)
  assert.equal(clears,2)
  const move = Object.assign(new Event('pointermove'), {clientX: 0, clientY: 0})
  win.dispatchEvent(move)
  for(let i=0; i<12; i++) tick(1000/60)
  assert.equal(skies,656)
  cleanup()
})
test('encounters rotate without repeats and stay inside the viewport', () => {
  const {api} = fixture()
  const draw = api.encounterDeck(()=>.4)
  const list = Array.from({length:48},()=>draw().id)
  for (const start of [0,24]) assert.equal(new Set(list.slice(start,start+24)).size,24)
  assert.notEqual(list[23],list[24])
  for(const w of [360,768,1200,1536,1920]) for(const right of [true,false]) {
    const {x,y,size} = api.encounterLayout(w,720,right,{x:w-30,y:40})
    assert.ok(x-size/2>0 && x+size/2<w && y-size/2>0 && y+size/2<720)
    if(w>=1536 && !right) assert.ok(x-size/2>264)
  }
})
test('manual and automatic scenes, interruption, fallback and visibility share one clock', () => {
  const {api,mission,doc,background,frames,tick,scenes,cues,cleanup} = fixture()
  api.useExpedition({state:'idle',fleet:false,mission})
  tick(0)
  assert.equal(background.hidden,true)
  assert.equal(mission.current.api.start(true),true)
  const event = scenes.at(-1).event
  assert.equal(cues[0],event.id)
  tick(event.duration * 560)
  assert.equal(scenes.at(-1).peak,true)
  mission.current.api.end()
  assert.equal(cues.at(-1),'stop')
  tick(16000)
  assert.equal(scenes.at(-1).manual,false)
  mission.current.blocked = true
  tick(44)
  assert.equal(scenes.at(-1),null)
  assert.equal(mission.current.api.start(true),false)
  doc.hidden=true; doc.dispatchEvent(new Event('visibilitychange'))
  assert.equal(frames.size,0)
  doc.hidden=false; doc.dispatchEvent(new Event('visibilitychange'))
  assert.equal(frames.size,1)
  cleanup()
  assert.equal(frames.size,0)
  assert.equal(mission.current.api,null)
})
test('shot crosses its impact time once even after a skipped frame', () => {
  const {api,mission,tick,frames,cues,cleanup} = fixture()
  api.useExpedition({state:'idle',fleet:false,mission})
  api.AstraShot({weapon:{ms:1200,kind:'beam',hit:320},onFailure:assert.fail})
  tick(319)
  assert.deepEqual(cues,['fire'])
  tick(47); tick(80)
  assert.deepEqual(cues,['fire','beamImpact'])
  cleanup()
  assert.equal(frames.size,0)
  assert.equal(cues.at(-1),'cancel')
})
