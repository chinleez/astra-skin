// One deterministic frame, in CSS pixels. The caller owns the clock, canvas and audio.
// Aim-space +X points downrange. All flight paths meet (range, 0) at shot.hit.
function drawWeaponShot(ctx, shot, elapsed) {
  const { id, kind, x, y, dx, dy, hue, hit, ms } = shot
  if (![x, y, dx, dy, hue, hit, ms, elapsed].every(Number.isFinite) ||
      hit <= 0 || ms <= hit || elapsed < 0 || elapsed >= ms) return
  const range = Math.hypot(dx, dy)
  if (range < 1) return
  const heading = Math.atan2(dy, dx)
  const flight = Math.min(1, elapsed / hit)
  const aftermath = Math.max(0, (elapsed - hit) / (ms - hit))
  const struck = elapsed >= hit
  const tau = Math.PI * 2
  const light = `hsl(${hue}, 98%, 69%)`
  const fringe = `hsl(${(hue+34)%360}, 92%, 61%)`
  const ice = '#efffff'
  const amber = '#ffbf7c'
  const span = Math.min(108, range * .19)
  const clock = elapsed / 1000

  function stroke(color, width, alpha) {
    ctx.globalAlpha = alpha
    ctx.lineWidth = width
    ctx.strokeStyle = color
    ctx.stroke()
  }
  function line(ax, ay, bx, by, color, width = 1, alpha = 1) {
    ctx.beginPath()
    ctx.moveTo(ax, ay)
    ctx.lineTo(bx, by)
    stroke(color, width, alpha)
  }
  function ring(cx, cy, radius, color, alpha, ratio = 1, rotation = 0, width = 1, arc = tau) {
    ctx.beginPath()
    ctx.ellipse(cx, cy, radius, radius * ratio, rotation, 0, arc)
    stroke(color, width, alpha)
  }
  function polygon(points, fill, alpha = 1) {
    ctx.beginPath()
    ctx.moveTo(points[0], points[1])
    for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i+1])
    ctx.closePath()
    ctx.fillStyle = fill
    ctx.globalAlpha = alpha
    ctx.fill()
  }
  function glow(cx, cy, radius, color, alpha) {
    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
    gradient.addColorStop(0, ice)
    gradient.addColorStop(.17, color)
    gradient.addColorStop(1, 'transparent')
    ctx.globalAlpha = alpha
    ctx.fillStyle = gradient
    ctx.fillRect(cx-radius, cy-radius, radius*2, radius*2)
  }

  // A folding practice drone, with a recessed aperture and four lock brackets.
  function target() {
    const lock = Math.min(1, flight * 3)
    const fade = Math.max(0, 1 - aftermath * 5)
    if (!fade) return
    ctx.save()
    ctx.translate(range, 0)
    ctx.rotate(-heading)
    const r = 24 + (1-lock)**2 * 28
    ring(0, 0, r + 5, light, .28 * fade, 1, clock * 2, .85, 3.6)
    for (let n = 0; n < 4; n++) {
      ctx.rotate(tau / 4)
      line(r, -r, r-8, -r, amber, 1.2, fade)
      line(r, -r, r, 8-r, amber, 1.2, fade)
      line(0, 4-r, 0, -r-3, ice, .75, .7*fade)
    }
    ctx.rotate(-.2 + .18*Math.sin(clock*5))
    for (const sign of [-1,1]) {
      ctx.save()
      ctx.scale(sign, 1)
      const wing = 8 + lock*11
      polygon([4,-6, wing,-13, 14,5, 7,11, 5,5], '#243854', fade)
      polygon([4,-6, wing,-13, 10,-3], '#9cbacf', fade)
      line(wing-2,-10, 12,1, amber, 1.3, fade)
      ctx.restore()
    }
    polygon([0,-10, 9,-2, 6,7, 0,12, -6,7, -9,-2], '#0a1325', fade)
    ring(0,0,6,'#779ab5',fade)
    glow(0,0,9,'#ff6648',fade)
    ctx.restore()
  }

  // lateral displacement, oscillations, launch delay, trail length and width
  function stream(bend, waves, delay, tail, width, color = light, shape = '', origin = 0, reach = 1) {
    if (flight < delay) return
    const p = (flight-delay)/(1-delay)
    const position = t => (origin + t * reach) * range
    const end = position(p)
    const offset = t => span * bend * Math.sin(t*Math.PI) * Math.cos(waves*t*tau)
    const start = Math.max(0, p-tail)
    const tip = offset(p)
    ctx.beginPath()
    ctx.moveTo(position(start), offset(start))
    const steps = 8 + 12 * Math.abs(waves)
    for (let i=1; i<=steps; i++) {
      const t = start + (p-start) * i / steps
      ctx.lineTo(position(t), offset(t))
    }
    stroke(color, width*4, .09)
    stroke(color, width*1.8, .45)
    stroke(ice, width*.54, .94)
    glow(end,tip, 6+width*2, color, .85)
    ctx.save()
    ctx.translate(end,tip)
    ctx.rotate(Math.atan2(tip-offset(p-.002), range*.002))
    if (shape === 'dart') {
      polygon([0,0,-12,4,-9,0,-12,-4], ice)
      line(-9,0,-22,0,color,2)
    } else if (shape === 'drone') {
      polygon([6,0,-6,6,-3,0,-6,-6], '#9dc4e2')
      line(-3,0,2,0,ice,1.5)
    } else if (shape === 'well') {
      ring(0,0,14,color,.9,.28,clock*5,2)
      polygon([-5,-4,4,-5,6,0,2,6,-5,4], '#050916')
    }
    ctx.restore()
  }

  function fire() {
    const p = flight, d = range*p
    glow(0,0, 9 + 14*(1-p), light, .88*(1-p))
    switch (id) {
      case 'photon':
        stream(0,0,0,.4,3)
        polygon([d,0,d-39,4,d-26,0,d-39,-4], ice, .88)
        break
      case 'ion':
        for (const side of [-1,1]) stream(.14*side, 4, 0, .7, 1.8, side>0 ? light : fringe)
        break
      case 'rail':
        stream(0,0,0,1,1.6)
        for (let s=40; s<d; s+=48) ring(s,0,15,light,.58,.23,Math.PI/2)
        break
      case 'phase':
        for (let i=-1; i<=1; i++) stream(.49*i,1.5,.06*(i+1),.58,1.2,i===0 ? ice : fringe)
        break
      case 'cross':
        for (const side of [-1,1]) stream(side, .5, 0, 1, 1.6)
        break
      case 'orbital': {
        const a = -Math.PI/2-heading
        const lift = Math.min(140,Math.max(12,y+dy-8))*(1-p)
        const ax = d + Math.cos(a)*lift*p*4, ay = Math.sin(a)*lift*p*4
        line(0,0,ax,ay,light,1,.56)
        line(ax,ay,ax+Math.cos(a)*48,ay+Math.sin(a)*48,light,6,.55)
        glow(ax,ay,18,amber,1)
        break
      }
      case 'barrage':
        for(let i=-2;i<=2;i++) stream(i*.17,0,(i+2)*.11,.16,2.2)
        break
      case 'swarm':
        for(let i=-2;i<=2;i++) stream(i*.68,.5,(i+2)*.08,.3,1.2,amber,'dart')
        break
      case 'torpedo':
        stream(.32,0,0,.38,5,fringe,'dart')
        ring(d,span*.32*Math.sin(p*Math.PI),15,light,.78,.38,Math.PI/2)
        break
      case 'scatter':
        for(let i=-6;i<=6;i++) stream(i*.23,0,Math.abs(i)*.04,.047,1)
        break
      case 'nova':
        stream(0,0,0,.18,4)
        for(let i=0;i<6;i++) ring(d,0,16,light,.55,.25,clock*3+i*.54)
        break
      case 'gamma':
        for(let i=-1;i<=1;i++) stream(i*.36,3,.15*(i+1),.25,2.2,fringe)
        break
      case 'flare':
        for(let i=1;i<=4;i++) stream(-.22*i,0,0,.6,1.3,i%2 ? amber : light)
        break
      case 'meteor':
        for(let i=1;i<=3;i++) stream((dy>0 ? -1 : 1)*i*.35,0,.14*(i-1),.34,5-i,amber)
        break
      case 'emp':
        for(let i=0;i<3;i++) if(p>=i*.13) ring(d-i*.13*range,0,10+p*21,light,.85-i*.22,.23,Math.PI/2,2)
        break
      case 'curve':
        stream(.72,0,0,1,1.7)
        ring(d,.72*span*Math.sin(p*Math.PI),32,ice,.82,.65,p*3,1.7,2.9)
        break
      case 'blackhole': stream(-.5,0,0,.19,6,fringe,'well'); break
      case 'singularity':
        for (const sign of [-1,1]) stream(.65*sign,1,0,.31,2.6,light,'well')
        break
      case 'shield':
        stream(0,0,0,.19,1.5)
        for(let i=0;i<6;i++) line(d+13*Math.cos(i*tau/6),13*Math.sin(i*tau/6),d+13*Math.cos((i+1)*tau/6),13*Math.sin((i+1)*tau/6),light,2)
        break
      case 'field':
        for(const sign of [-1,1]) stream(.24*sign,2,0,.9,1.2)
        ring(d,0,23,light,.75,.25,p*tau)
        break
      case 'freeze':
        stream(0,0,0,.28,1.1)
        for(let i=0;i<12;i++) line(d+8*Math.cos(i*tau/12),8*Math.sin(i*tau/12),d+14*Math.cos(i*tau/12),14*Math.sin(i*tau/12),ice)
        break
      case 'zero':
        for(let i=-3;i<=3;i++) stream(i*.12,1,.08*Math.abs(i),.13,1.3,ice,'dart')
        break
      case 'decoy':
        for(let i=-1;i<=1;i++) stream(i*.78,0,0,.13,1.4,light,'drone')
        break
      case 'cloak':
        for(let i=0;i<5;i++) if(p>=i*.065) ring(d-i*.065*range,0,6+i*4,fringe,.78-i*.13,.33,1.2,1.3,4)
        break
      case 'drone':
        for(let i=-2;i<=2;i++) stream(i*.41,1,.04*Math.abs(i),.1,1.15,light,'drone')
        break
      case 'nanite':
        for(let i=0;i<13;i++) stream(.65*Math.sin(i*5),i%4,.02*i,.021,.75,i%3 ? light : ice)
        break
      case 'cannon':
        for(const t of [.26,.74]) ring(range*t,0,24,light,.86,.27,1.57,2)
        if(p<=.5) stream(0,0,0,.12,2,light,'well',0,.52)
        else stream(0,0,.5,.24,2,light,'well',.74,.26)
        break
      case 'rift':
        for(const sign of [-1,1]) stream(.2*sign,6,0,.83,1.3,fringe)
        break
    }
  }

  function impact() {
    const t = aftermath, alpha = (1-t)**2, spread = (1-(1-t)**3)
    const radius = 9 + spread*(kind==='burst' ? 88 : 60)
    ctx.translate(range,0)
    ctx.rotate(-heading)
    glow(0,0,48 + 30*spread,light,alpha*.77)
    const flare = 82 * Math.max(0,1-t*3)
    line(-flare,0,flare,0,ice,1.25,alpha)
    ring(0,0,radius,light,alpha,.62,-.37,1.25)
    if (kind === 'void') {
      const size = 11 + Math.sin(Math.PI*t)*18
      ctx.beginPath()
      ctx.arc(0,0,size,0,tau)
      ctx.fillStyle = '#040916'
      ctx.globalAlpha = Math.min(1, (1-t)*4)
      ctx.fill()
      stroke(fringe,2,1-t)
      for(let i=0;i<4;i++) ring(0,0,size*(1.4+i*.17),i%2 ? light : ice,1-t,.29,clock*2+i*.22,1.2,4.3)
    } else if(kind === 'ward' || kind === 'ring') {
      const sides = id==='shield' ? 6 : 16
      const angle = id==='freeze' ? 0 : clock*1.2
      for(let i=0;i<sides;i++) {
        const a = i*tau/sides+angle
        const b = a+tau/sides*.89
        line(radius*Math.cos(a),radius*Math.sin(a),radius*Math.cos(b),radius*Math.sin(b),light,2,1-t)
      }
    } else if(kind === 'ghost') {
      for(const sign of [-1,1]) for(let i=-4;i<=4;i++) {
        const cx = sign*spread*44+4*Math.sin(i+elapsed*.03)
        line(cx-14+Math.abs(i)*2,i*3,cx+14-Math.abs(i)*2,i*3,light,1,1-t)
      }
    }
    // Deterministic fragments avoid flicker, even when the browser skips frames.
    const count = kind==='burst' ? 32 : 17
    for(let i=0;i<count;i++) {
      const a = i*2.39996 + hue*.1 + (kind==='void' ? t*5 : 0)
      const depth = ((i*17+13)%31)/31
      const distance = (kind==='void' ? 1-spread : spread)*radius*(.52+depth*.89)
      const px = Math.cos(a)*distance, py = Math.sin(a)*distance
      const l = 2 + depth*10*(1-t)
      line(px,py,px+Math.cos(a)*l,py+Math.sin(a)*l,i%4===0 ? amber : light,1.4,1-t)
      if(i%3===0) polygon([px,py,px-l*.64,py-l*.4,px+l*.31,py-l*.55],ice,alpha)
    }
  }

  ctx.save()
  try {
    ctx.translate(x,y)
    ctx.rotate(heading)
    ctx.lineCap = 'round'
    ctx.globalCompositeOperation = 'source-over'
    target()
    if (struck) impact()
    else fire()
  } finally {
    ctx.restore()
  }
}
