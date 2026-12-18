// One clock for the sky, ship traffic, and encounters. A hidden page accrues
// no simulation time. Pointer motion is sampled only on rendered frames.
function encounterDeck(random = Math.random) {
  let deck = []
  let previous
  return () => {
    if (!deck.length) {
      deck = EXPEDITION_EVENTS.slice()
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1))
        ;[deck[i], deck[j]] = [deck[j], deck[i]]
      }
      if (deck.at(-1) === previous) deck.unshift(deck.pop())
    }
    previous = deck.pop()
    return previous
  }
}

function encounterLayout(width, height, right, anchor) {
  const margin = (width - 264 - 880) / 2
  const compact = margin < 196 || height < 540
  const size = Math.min(320, width * .52, height * .36, compact ? 156 : margin - 44)
  const edge = size * .58
  const clamp = (p, limit) => Math.max(edge, Math.min(limit - edge, p))
  if (compact) {
    const x = anchor?.x ?? width * .75, y = anchor?.y ?? height * .44
    return { size, x: clamp(x + (x > width / 2 ? -1 : 1) * (edge + 50), width), y: clamp(y, height * .79) }
  }
  return { size, x: right ? width - margin / 2 : 264 + margin / 2, y: height * .655 }
}

function useExpedition({ reducedMotion, state, fleet, mission }) {
  const sky = React.useRef(null)
  const traffic = React.useRef(null)
  const [ready, setReady] = React.useState(false)
  const latest = mission
  React.useLayoutEffect(() => { Object.assign(latest.current, { state, fleet }) })
  React.useEffect(() => {
    const surface = traffic.current
    const background = sky.current
    if (!surface || !background || reducedMotion) { setReady(false); return }
    const ctx = surface.getContext('2d')
    if (!ctx) return
    const next = encounterDeck()
    let active = null
    let frame = 0, last = null, time = 0, deadline = 4, flybyAt = 6
    let width = 0, height = 0, density = 0
    let gpu = null, tried = false, cost = 0, slow = 0
    let skyAt = -Infinity, dirty = false
    let tx = 0, ty = 0, px = 0, py = 0
    const lowPower = (navigator.hardwareConcurrency || 8) < 5
    let economy = lowPower
    const track = e => {
      tx = 2 * e.clientX / window.innerWidth - 1
      ty = 2 * e.clientY / window.innerHeight - 1
    }
    const resetSky = () => {
      background.hidden = true
      gpu?.dispose()
      gpu = null
    }
    const lost = event => { event.preventDefault(); resetSky(); tried = true }
    const restored = () => { tried = false }
    const end = () => {
      surface.removeAttribute('data-manual')
      active?.cancel?.()
      active = null
      deadline = time + 8 + 7 * Math.random()
      latest.current.onScene(null)
    }
    const start = manual => {
      if (document.hidden || latest.current.blocked || !width) return false
      if (active) end()
      const event = next()
      if (manual && width < 1536) surface.setAttribute('data-manual','true')
      const right = !latest.current.fleet && Math.random() < .5
      const anchor = latest.current.anchor?.()
      const pos = encounterLayout(width, height, right, anchor)
      active = { event, right, anchor, since: time, peak: false, manual,
        cancel: astraSound.scene(event.id, 2 * pos.x / width - 1, manual ? .25 : .64, event.duration) }
      latest.current.onScene({ event, ...pos, manual, peak: false })
      return true
    }
    latest.current.api = { start, end }
    const report = (id, x, y, pass) => {
      if (!pass || pass.phase < .36 || pass.phase > .46) return
      if (time < flybyAt || active || latest.current.blocked || latest.current.fleet || id === 'station') return
      if (x < 0 || x > width || y < 0 || y > height) return
      astraSound.scene('flyby', pass.reverse ? .82 : -.82, id === 'fighter' ? .52 : .68, 2.2)
      flybyAt = time + 13 + Math.random() * 12
    }
    const draw = now => {
      if (document.hidden) return
      frame = requestAnimationFrame(draw)
      const dt = last === null ? 0 : now - last
      const moving = Math.abs(tx-px) + Math.abs(ty-py) > .015
      const interval = !active && !moving && window.innerWidth < 1360 ? 200 : economy ? 64 : 32
      if (last !== null && dt < interval) return
      last = now
      time += dt / 1000
      const started = performance.now()
      const { state, blocked, fleet, onScene } = latest.current
      const w = window.innerWidth, h = window.innerHeight
      if (!w || !h) return
      const ratio = Math.min(window.devicePixelRatio || 1, economy ? 1 : 1.5, Math.sqrt(3200000 / (w*h)))
      if (w !== width || h !== height || ratio !== density) {
        if (!width) setReady(true)
        width = w; height = h; density = ratio
        skyAt = -Infinity
        surface.width = Math.ceil(w * ratio); surface.height = Math.ceil(h * ratio)
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      }
      px += (tx - px) * .09; py += (ty - py) * .09
      const dark = document.body.hasAttribute('data-ds-dark-theme')
      const wide = w >= 1360
      if (wide && dark && !tried) {
        tried = true
        try { gpu = createDeepSky(background) } catch { resetSky() }
      }
      if (wide && dark && gpu) {
        if (background.hidden || moving || now - skyAt >= (economy ? 145 : 95)) {
          skyAt = now
          try {
            if (gpu.draw(w, h, time, px, py, economy ? 0 : 1)) {
              if (background.hidden) background.hidden = false
            } else resetSky()
          } catch { resetSky() }
        }
      } else if (!background.hidden) background.hidden = true
      if (dirty) ctx.clearRect(0, 0, w, h)
      dirty = false
      if (wide && !(active?.manual && w < 1536)) {
        ctx.save()
        ctx.translate(px * 10, py * 6)
        ctx.globalAlpha = state === 'waiting' ? .3 : dark ? .85 : .68
        dirty = drawFleet(ctx, w, h, time, economy ? 0 : 1, report)
        ctx.restore()
      }
      const auto = !fleet && state !== 'waiting' && w >= 1536 && h >= 540
      if (active && (blocked || (!active.manual && !auto))) end()
      if (!active && !blocked && auto && time >= deadline) start(false)
      if (active) {
        const { event, right, since, manual } = active
        const p = (time - since) / event.duration
        if (p >= 1) end()
        else {
          const pos = encounterLayout(w, h, right, active.anchor)
          if (!active.peak && p >= event.peak) {
            active.peak = true
            onScene({ event, ...pos, manual, peak: true })
          }
          ctx.save()
          dirty = true
          drawEncounter(ctx, event, pos.x, pos.y, pos.size, p, time)
          ctx.restore()
        }
      }
      cost = .92 * cost + .08 * (performance.now() - started)
      slow = cost > 12 || dt > interval + 28 ? slow + 1 : 0
      if (slow > 12) economy = true
    }
    const visibility = () => {
      cancelAnimationFrame(frame)
      last = null
      if (document.hidden) {
        if (active) end()
        ctx.clearRect(0, 0, width, height)
      } else frame = requestAnimationFrame(draw)
    }
    background.addEventListener('webglcontextlost', lost)
    background.addEventListener('webglcontextrestored', restored)
    window.addEventListener('pointermove', track, { passive: true })
    document.addEventListener('visibilitychange', visibility)
    visibility()
    return () => {
      latest.current.api = null
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', track)
      document.removeEventListener('visibilitychange', visibility)
      background.removeEventListener('webglcontextlost', lost)
      background.removeEventListener('webglcontextrestored', restored)
      if (active) end()
      resetSky()
    }
  }, [reducedMotion])
  return { sky, traffic, ready }
}

// Track one projectile at a time. The shot carries the muzzle coordinates
// sampled when it fired, so hovering the bot cannot move a distant impact.
function AstraShot({ weapon, onFailure }) {
  const ref = React.useRef(null)
  React.useLayoutEffect(() => {
    const surface = ref.current
    if (!surface) return
    const ctx = surface.getContext('2d')
    if (!ctx) { onFailure(true); return }
    const w = window.innerWidth, h = window.innerHeight
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(4000000 / (w*h)))
    surface.width = Math.ceil(w*ratio); surface.height = Math.ceil(h*ratio)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    const started = performance.now()
    let request, hit = false, cancel
    const tick = () => {
      const elapsed = performance.now() - started
      if (document.hidden || elapsed >= weapon.ms) { ctx.clearRect(0,0,w,h); cancel?.(); return }
      ctx.clearRect(0,0,w,h)
      ctx.save()
      try { drawWeaponShot(ctx, weapon, elapsed) }
      catch { onFailure(true); return }
      finally { ctx.restore() }
      if (!hit && elapsed >= weapon.hit) {
        hit = true
        astraSound.play(BOT_WEAPON_CUES[weapon.kind], weapon.volume, weapon)
      }
      request = requestAnimationFrame(tick)
    }
    tick()
    if (request !== undefined) cancel = astraSound.play('fire', weapon.volume, weapon)
    return () => { cancelAnimationFrame(request); cancel?.() }
  }, [weapon, onFailure])
  return h('canvas', { ref, className: 'astra-shot', 'aria-hidden': true })
}
