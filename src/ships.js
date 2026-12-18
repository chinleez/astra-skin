    // Hull coordinates: +x forward, +y starboard, +z dorsal. Units are 1/100 hull length.
    // Meshes are shared across all frames. Only projected coordinates and draw order mutate.
    const astraShipyard = (() => {
      const palettes = [
        [[7, 20, 34], [106, 151, 175]], [[12, 31, 48], [197, 226, 239]],
        [[4, 12, 25], [55, 93, 125]], [[16, 29, 41], [214, 154, 90]],
        [[8, 43, 59], [92, 233, 247]]
      ].map(([low, high]) => Array.from({ length: 32 }, (_, level) =>
        'rgb(' + low.map((v, i) => Math.round(v + (high[i] - v) * level / 31)).join(',') + ')'))
      const models = new Map()
      const tau = 2 * Math.PI

      function build(id, create) {
        const points = [], faces = [], engines = [], lights = []
        const point = (x, y, z) => {
          const p = { x, y, z, u: 0, v: 0, depth: 0 }
          points.push(p)
          return p
        }
        function face(corners, paint) {
          const [a, b, c] = corners
          const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z
          const vx = c.x - a.x, vy = c.y - a.y, vz = c.z - a.z
          const nx = uy*vz - uz*vy, ny = uz*vx - ux*vz, nz = ux*vy - uy*vx
          const length = Math.hypot(nx, ny, nz)
          if (length) faces.push({ corners, paint, nx: nx/length, ny: ny/length, nz: nz/length, depth: 0, color: '' })
        }
        // Tapered deck with a bevel, side walls and a darker underside. Convex footprints only.
        function deck(outline, base, top, paint = 0, inset = .83) {
          const cx = outline.reduce((v, p) => v + p[0], 0) / outline.length
          const cy = outline.reduce((v, p) => v + p[1], 0) / outline.length
          const lower = [], shoulder = [], upper = []
          for (const [x, y] of outline) {
            lower.push(point(x, y, base))
            shoulder.push(point(x, y, base + (top - base) * .56))
            upper.push(point(cx + (x-cx)*inset, cy + (y-cy)*inset, top))
          }
          face(upper, paint)
          face(lower.slice().reverse(), 2)
          for (let i = 0; i < outline.length; i++) {
            const j = (i+1) % outline.length
            face([lower[i], lower[j], shoulder[j], shoulder[i]], 2)
            face([shoulder[i], shoulder[j], upper[j], upper[i]], paint === 0 ? 1 : paint)
          }
        }
        function panel(x, y, length, width, base, height, paint) {
          deck([[x,y-width/2],[x+length,y-width/2],[x+length,y+width/2],[x,y+width/2]], base, base+height, paint)
        }
        function mirror(outline, base, top, paint) {
          deck(outline, base, top, paint)
          deck(outline.map(([x, y]) => [x, -y]).reverse(), base, top, paint)
        }
        function light(x, y, z, warm = false) {
          lights.push({ p: point(x,y,z), warm })
        }
        function engine(x, y, z, radius) {
          panel(x, y, radius*3, radius*2.5, z-radius, radius*2, 2)
          engines.push({ p: point(x-1, y, z), radius })
        }
        create({ deck, mirror, panel, light, engine })
        models.set(id, { points, faces, engines, lights, visible: [] })
      }

      build('flagship', ({ deck, mirror, panel, light, engine }) => {
        // Forked bow, swept outriggers and an inset cyan reactor channel.
        deck([[-46,-9],[-22,-15],[15,-10],[37,0],[15,10],[-22,15],[-46,9]],-6,5)
        mirror([[-42,12],[-10,7],[50,5],[42,10],[-35,25]],-2,3,0)
        mirror([[-49,26],[-38,16],[-8,15],[-30,23]],2,5,1)
        mirror([[-8,8],[42,6],[21,10],[-18,13]],3,5,1)
        panel(-31,0,55,3,5,1,4)
        deck([[-31,-6],[-14,-9],[10,0],[-14,9],[-31,6]],5,10,1)
        panel(-23,0,17,5,10,2,2)
        panel(-19,0,11,2,12,1,4)
        for (const s of [-1,1]) {
          engine(-42,s*15,0,3.2)
          light(-40,s*23,5,true)
          light(35,s*8,4)
        }
        engine(-50,0,0,4.8)
      })
      build('carrier', ({ deck, mirror, panel, light, engine }) => {
        // Twin flight decks flank an open launch trench.
        deck([[-44,-17],[18,-17],[36,0],[18,17],[-44,17]],-6,2)
        mirror([[-49,7],[50,7],[41,15],[16,22],[-40,22]],-4,6,0)
        panel(-43,0,68,9,2,.8,2)
        for (const s of [-1,1]) {
          panel(-35,s*12,66,2,6,.7,1)
          panel(-38,s*4,56,1,2.8,.4,4)
          for (let x = -32; x < 20; x += 10) light(x,s*17,6.7,x < -20)
          engine(-50,s*13,0,4)
        }
        panel(-29,-16,19,8,6,6,1)
        panel(-22,-16,10,4,12,1,4)
      })
      build('cruiser', ({ deck, mirror, panel, light, engine }) => {
        deck([[-49,-8],[-23,-14],[32,-5],[42,0],[32,5],[-23,14],[-49,8]],-6,4)
        mirror([[-43,19],[-34,10],[9,8],[-27,18]],-3,3,0)
        panel(-24,0,33,11,4,5,1)
        panel(-16,0,14,6,9,1,4)
        for (const s of [-1,1]) {
          panel(-5,s*5,55,3,5,3,2)
          panel(34,s*5,14,1,8,.3,4)
          engine(-50,s*5,0,3.7)
          light(-35,s*15,4,true)
        }
      })
      build('scout', ({ deck, mirror, panel, light, engine }) => {
        mirror([[-50,36],[-27,4],[47,0],[-14,31]],-2,2,2)
        deck([[-35,0],[-12,-10],[50,0],[-12,10]],-4,7,0,.52)
        panel(-9,0,16,4,7,1,4)
        for (const s of [-1,1]) {
          light(-43,s*31,3)
          engine(-31,s*4,0,2)
        }
      })
      build('fighter', ({ deck, mirror, panel, light, engine }) => {
        mirror([[-48,33],[-14,4],[23,4],[-21,34]],-2,2,1)
        mirror([[-45,29],[-25,29],[-31,34],[-44,34]],2,4,3)
        deck([[-45,-8],[5,-11],[50,0],[5,11],[-45,8]],-5,7,0,.6)
        deck([[-9,-5],[20,0],[-9,5]],7,10,4)
        for (const s of [-1,1]) {
          engine(-50,s*6,0,4)
          light(-33,s*32,4,true)
        }
      })
      build('ark', ({ deck, panel, light, engine }) => {
        panel(-43,0,80,14,-6,11,2)
        deck([[26,-14],[43,-11],[50,-5],[50,5],[43,11],[26,14]],-8,9,1)
        panel(35,0,8,16,9,1,4)
        for (const s of [-1,1]) {
          for (let i = 0; i < 4; i++) {
            panel(-37+16*i, s*10,14,15,-7,15,i%2 ? 0 : 3)
            light(-31+16*i,s*15,8)
          }
          engine(-50,s*10,0,5)
        }
        panel(-40,0,65,3,5,3,1)
      })
      build('station', ({ deck, panel, light }) => {
        const polar = (r, a) => [r*Math.cos(a), r*Math.sin(a)]
        for (let i = 0; i < 24; i++) {
          const a = tau*i/24, b = a + tau/24 - .009
          deck([polar(38,a),polar(47,a),polar(47,b),polar(38,b)],-3,3,i%3 ? 0 : 1)
          light(...polar(43,a),3.6,i%6 === 0)
          if (i%4 === 0) {
            deck([polar(6,a-.2),polar(40,a-.04),polar(40,a+.04),polar(6,a+.2)],-2,1)
            deck([polar(37,a-.07),polar(50,a-.07),polar(50,a+.07),polar(37,a+.07)],2,7,3)
          }
        }
        deck(Array.from({length: 8}, (_,i) => polar(13,tau*i/8)),-11,12)
        panel(-5,0,10,10,12,4,4)
        light(0,0,17)
      })

      // Rotate about the longitudinal axis, then pitch toward the observer.
      // Cache each vertex once per frame. Back-face culling precedes depth sorting.
      function render(ctx, id, x, y, size, heading, bank, time) {
        const mesh = models.get(id)
        if (!mesh || !(size > 0) || ![x,y,size,heading,bank,time].every(Number.isFinite)) return
        const { points, faces, engines, lights, visible } = mesh
        const cb = Math.cos(bank), sb = Math.sin(bank)
        // The habitat wheel spins in its own tilted plane, so its orbit stays fixed.
        const phase = id === 'station' ? time*.085 : 0
        const co = Math.cos(phase), si = Math.sin(phase)
        const pitch = id === 'station' ? .24 : .15*Math.sin(time*.45)
        const cp = Math.cos(pitch), sp = Math.sin(pitch)
        const lx = -.53*Math.cos(heading) - .54*Math.sin(heading)
        const ly = .53*Math.sin(heading) - .54*Math.cos(heading)
        for (const p of points) {
          const px = p.x*co - p.y*si, py = p.x*si + p.y*co
          const roll = py*sb + p.z*cb
          p.depth = px*sp + roll*cp
          const scale = 310/(310-p.depth)
          p.u = (px*cp - roll*sp)*scale
          p.v = (py*cb - p.z*sb)*scale
        }
        visible.length = 0
        for (const f of faces) {
          const nx = f.nx*co - f.ny*si, ny = f.nx*si + f.ny*co
          const roll = ny*sb + f.nz*cb
          const nz = nx*sp + roll*cp
          if (nz <= 0) continue
          const dot = (nx*cp-roll*sp)*lx + (ny*cb-f.nz*sb)*ly + nz*.65
          f.color = palettes[f.paint][Math.round(3 + 28*Math.max(0,Math.min(1,dot)))]
          let depth = 0
          for (const p of f.corners) depth += p.depth
          f.depth = depth/f.corners.length
          visible.push(f)
        }
        visible.sort((a,b) => a.depth-b.depth)
        ctx.save()
        ctx.translate(x,y)
        ctx.rotate(heading)
        ctx.scale(size/100,size/100)
        for (const { p, radius } of engines) {
          const length = radius * (id === 'fighter' ? 12 : 8) * (1+.12*Math.sin(22*time+p.y))
          const jet = ctx.createLinearGradient(p.u-length,p.v,p.u,p.v)
          jet.addColorStop(0,'rgba(45,77,255,0)')
          jet.addColorStop(.72,'rgba(52,189,255,.58)')
          jet.addColorStop(1,'#e0ffff')
          ctx.fillStyle = jet
          ctx.beginPath()
          ctx.moveTo(p.u,p.v-radius)
          ctx.lineTo(p.u-length,p.v)
          ctx.lineTo(p.u,p.v+radius)
          ctx.fill()
        }
        ctx.lineWidth = Math.min(.48, 35/size)
        ctx.lineJoin = 'round'
        for (const f of visible) {
          const [first] = f.corners
          ctx.beginPath()
          ctx.moveTo(first.u,first.v)
          for (let i = 1; i < f.corners.length; i++) ctx.lineTo(f.corners[i].u,f.corners[i].v)
          ctx.closePath()
          ctx.fillStyle = ctx.strokeStyle = f.color
          ctx.fill()
          if (size >= 46) ctx.stroke()
        }
        for (const { p, warm } of lights) {
          const bright = .6 + .38*Math.sin(3*time + p.x*.15)
          const r = Math.min(2.5, Math.max(.7, 76/size))
          ctx.fillStyle = warm ? '#ffbe76' : '#89faff'
          ctx.beginPath()
          ctx.arc(p.u,p.v,r*bright,0,tau)
          ctx.fill()
        }
        ctx.restore()
      }
      return render
    })()

    function drawShip(ctx, id, x, y, size, heading = 0, bank = 0, time = 0) {
      astraShipyard(ctx,id,x,y,size,heading,bank,time)
    }

    // A shared schedule leaves real gaps even with escorts and station traffic.
    const leftPasses = [
      { id:'carrier', start:8, duration:10, level:.20, size:98 },
      { id:'scout', start:24, duration:6, level:.54, size:42 },
      { id:'ark', start:39, duration:11, level:.72, size:72 }
    ]
    const rightPasses = [
      { id:'flagship', start:0, duration:10, level:.64, size:148 },
      { id:'fighter', start:17, duration:5, level:.76, size:46 },
      { id:'station', start:30, duration:12, level:.79, size:113 },
      { id:'cruiser', start:48, duration:8, level:.69, size:106 }
    ]
    function fleetPass(passes, time, detailed) {
      const cycle = Math.floor(time / 65)
      const t = time - cycle*65
      const pass = passes.find(item => t >= item.start && t < item.start + item.duration)
      if (!pass) return null
      const phase = (t - pass.start)/pass.duration
      const near = Math.sin(Math.PI*phase)**2
      const depth = .09 + .91*near
      const reverse = (cycle % 2 === 0) !== (pass.id === 'flagship')
      // Apparent speed peaks at closest approach, together with scale and light.
      const travel = phase - .68*Math.sin(2*Math.PI*phase)/(2*Math.PI)
      const simple = !detailed && (pass.id === 'station' || pass.id === 'carrier')
      return { id: simple ? 'scout' : pass.id, phase, near, reverse, u: reverse ? 1-travel : travel,
        level: pass.level, length: (simple ? 48 : pass.size)*depth,
        alpha: (.24 + .72*near)*Math.min(1, phase*9, (1-phase)*9) }
    }

    function drawFleet(ctx, w, h, time, quality, report) {
      if (!(w > 0 && h > 0) || ![w,h,time].every(Number.isFinite)) return
      const detailed = quality > 0 && w >= 760 && h >= 460
      const span = Math.min(320, w*.185, h*.34)
      const left = Math.min(w*.24, 264 + span*.44)
      const right = w - span*.52
      const scale = Math.min(1,span/240)
      const paint = (id, x, y, length, heading, bank, alpha, pass) => {
        ctx.save()
        ctx.globalAlpha *= alpha
        drawShip(ctx,id,x,y,length*scale,heading,bank,time)
        ctx.restore()
        if (report) report(id,x,y,pass)
      }
      // Each route stays in one flank. Phase wrapping happens only at zero opacity.
      const lane = (anchor, pass) => {
        const {id, level, length, reverse, alpha, phase, u} = pass
        const x = anchor + span*(u-.5)*.65
        const y = h*level + span*Math.sin(u*Math.PI)*.16
        const heading = Math.atan2(.16*Math.PI*Math.cos(Math.PI*u),.65) + (reverse ? Math.PI : 0)
        const bank = .28 + .54*Math.sin(phase*Math.PI*2)
        paint(id,x,y,length,heading,bank,alpha,pass)
        if (detailed && (id === 'fighter' || id === 'carrier')) {
          // A pair of escorts peels off the deck and rejoins before the ship fades.
          const spread = Math.sin(phase*Math.PI)**2
          const wing = length*scale
          for (const side of [-1,1]) {
            const dx = wing * (id === 'carrier' ? .05+spread*.59 : -.9)
            const dy = side*wing*(id === 'carrier' ? .12+spread*.36 : .68)
            ctx.save()
            ctx.globalAlpha *= alpha*spread
            drawShip(ctx,'fighter',x+dx*Math.cos(heading)-dy*Math.sin(heading),
              y+dx*Math.sin(heading)+dy*Math.cos(heading),wing*(id === 'carrier' ? .2 : .68),
              heading+side*.24*Math.sin(phase*2*Math.PI),bank*side,time)
            ctx.restore()
          }
        }
      }
      if (w < 560 || h < 350) return
      const inbound = fleetPass(leftPasses,time,detailed)
      const leftVisible = !!inbound && inbound.alpha >= .01
      if (leftVisible) lane(left,inbound)
      const pass = fleetPass(rightPasses,time,detailed)
      if (!pass || pass.alpha < .01) return leftVisible
      if (pass.id !== 'station') {
        lane(right,pass)
        return true
      }
      const sx = right + span*.4*(pass.u-.5)
      const sy = h*pass.level + span*.035*Math.cos(time*.22)
      paint('station',sx,sy,pass.length,-.28,.9+.1*Math.sin(time*.22),pass.alpha,pass)
      const orbit = time*.37
      const radius = scale*pass.length*.69
      ctx.save()
      ctx.globalAlpha *= pass.alpha
      drawShip(ctx,'fighter',sx + radius*Math.cos(orbit),sy + radius*.46*Math.sin(orbit),
        scale*pass.length*.16,Math.atan2(.46*Math.cos(orbit),-Math.sin(orbit)),.48,time)
      ctx.restore()
      return true
    }
