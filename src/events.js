    // Seconds, then normalized cues for the scene director. Every encounter is
    // seekable: all geometry follows progress and time, even after a dropped frame.
    const EXPEDITION_EVENTS = [
      ['eclipse', '日食 · 钻石环', 9, 'sky'],
      ['meteors', '双子流星雨', 7, 'sky'],
      ['flare', '恒星耀斑', 8, 'sky'],
      ['nova', '超新星爆发', 7, 'sky'],
      ['lens', '引力透镜', 9, 'anomaly'],
      ['rift', '空间裂缝', 7, 'anomaly'],
      ['wormhole', '虫洞开启', 8, 'anomaly'],
      ['blackhole', '黑洞吞噬', 10, 'anomaly'],
      ['cargo', '商船远航', 9, 'transit'],
      ['docking', '补给舰对接', 10, 'transit'],
      ['jump', '舰队跃迁', 7, 'transit'],
      ['train', '星际列车', 9, 'transit'],
      ['patrol', '战机巡逻', 8, 'combat'],
      ['escort', '陨石带护航', 11, 'combat'],
      ['salvo', '舰炮试射', 7, 'combat'],
      ['battle', '双舰交锋', 9, 'combat'],
      ['echo', '深空回响', 11, 'anomaly'],
      ['veil', '幽光星云', 10, 'anomaly'],
      ['swarm', '机械生命群', 8, 'life'],
      ['bloom', '能量生物', 9, 'life'],
      ['wreck', '漂流残骸', 9, 'discovery'],
      ['beacon', '未知信号', 7, 'discovery'],
      ['ruins', '古代遗迹', 10, 'discovery'],
      ['landing', '探测器着陆', 10, 'discovery']
    ].map(([id, name, duration, kind]) => ({ id, name, duration, kind, peak: .55 }))

    function drawEncounter(ctx, event, x, y, size, progress, time) {
      if (!event || !(size > 0 && progress > 0 && progress < 1)) return
      const p = progress, { id, peak } = event
      const { sin, cos, PI } = Math, tau = 2 * PI
      const ice = '#8ce7ff', gold = '#ffc380', violet = '#ac94ff', mint = '#79ffdc', dark = '#050c1f'
      const clamp = v => Math.min(1, Math.max(0, v))
      const ramp = (a, b) => clamp((p - a) / (b - a))
      const ease = (a, b) => { const u = ramp(a, b); return u*u*(3-2*u) }
      const flash = Math.exp(-Math.abs(p-peak)*33)
      const fade = ease(0, .1) * (1-ease(.89, 1))
      function paint(color, alpha, weight) {
        ctx.globalAlpha = base * clamp(alpha)
        if (weight) {
          ctx.lineWidth = weight
          ctx.strokeStyle = color
          ctx.stroke()
        } else {
          ctx.fillStyle = color
          ctx.fill()
        }
      }
      function oval(cx, cy, rx, ry, color, alpha = 1, weight = 0, tilt = 0, start = 0, end = tau) {
        ctx.beginPath()
        ctx.ellipse(cx, cy, rx, ry, tilt, start, end)
        paint(color, alpha, weight)
      }
      function line(ax, ay, bx, by, color, alpha = 1, width = 1) {
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by)
        paint(color, alpha, width)
      }
      function halo(cx, cy, radius, color, alpha = 1) {
        if (alpha < .005 || radius < .1) return
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
        g.addColorStop(0, '#ffffff'); g.addColorStop(.14, color); g.addColorStop(1, color+'00')
        oval(cx, cy, radius, radius, g, alpha)
      }
      function ship(type, sx, sy, width, heading = 0, bank = 0, alpha = 1) {
        if (width < 1 || alpha <= 0) return
        ctx.save()
        ctx.globalAlpha = base * alpha
        drawShip(ctx, type, sx, sy, width, heading, bank, time)
        ctx.restore()
      }
      function streak(cx, cy, dx, dy, color, alpha) {
        const g = ctx.createLinearGradient(cx, cy, cx-dx, cy-dy)
        g.addColorStop(0, '#ffffff'); g.addColorStop(.2, color); g.addColorStop(1, color+'00')
        line(cx, cy, cx-dx, cy-dy, g, alpha, 1.25)
        halo(cx, cy, 4, color, alpha)
      }
      function impact(cx, cy, at, radius, color) {
        const q = ramp(at, at+.23)
        if (p < at || q >= 1) return
        halo(cx, cy, radius * (.66 + q), color, (1-q)**3)
        oval(cx, cy, radius*Math.sqrt(q), radius*.46*Math.sqrt(q), color, 1-q, 1, -.3)
        for (let i = 0; i < 26; i++) {
          const a = i*2.4, r = radius*(.35 + (i%7)*.11)
          const dx = r*cos(a), dy = r*sin(a)
          line(cx+dx*q, cy+dy*q, cx+dx*q*.82, cy+dy*q*.82, i%3 ? color : '#fff', 1-q, i%4 ? .9 : 2)
        }
      }
      function rock(cx, cy, r, angle) {
        ctx.beginPath()
        for (let i = 0; i < 9; i++) {
          const a = angle + i*tau/9, d = r*(.85 + .17*sin(i*19.4))
          ctx.lineTo(cx + cos(a)*d, cy + sin(a)*d)
        }
        ctx.closePath()
        const g = ctx.createLinearGradient(cx-r, cy-r, cx+r, cy+r)
        g.addColorStop(0, '#ffc78c'); g.addColorStop(.47, '#495475'); g.addColorStop(.51, '#253150'); g.addColorStop(1, '#08152a')
        paint(g, 1, 0); paint('#c1b7b8', .66, .7)
      }
      function gate(cx, cy, radius, color, aperture) {
        if (aperture <= 0) return
        const r = radius * aperture
        oval(cx, cy, r*.48, r, dark, .88, 0, .18)
        for (let i = 0; i < 9; i++) {
          const a = i*2.4 + time*(i%2 ? 2 : -2.6), d = r*(.64 + i*.06)
          oval(cx, cy, d*.48, d, i%3 ? color : '#fff', .8, i%3 ? 1.5 : .6, .18, a, a+2.1)
        }
        halo(cx, cy, r*.6, color, .44)
      }
      ctx.save()
      const base = ctx.globalAlpha * fade
      ctx.translate(x, y); ctx.scale(size/270, size/270)
      ctx.lineCap = 'round'
      const phase = (p-peak)*tau
      switch (id) {
        case 'eclipse': {
          const moon = (p-peak)*128
          halo(0, 0, 88, gold, .6)
          oval(0, 0, 31, 31, '#ffeca5')
          oval(moon, 1, 32, 32, dark)
          oval(moon, 1, 32, 32, ice, .32, .6)
          halo(0, -31, 27, gold, flash)
          line(-79, -31, 79, -31, gold, .65*flash)
          break
        }
        case 'meteors': {
          for (let i = 0; i < 24; i++) {
            const q = i ? (p*(1.1 + i%3*.32) + i*.618)%1 : ramp(.39,.71)
            const k = i ? 17+i%7*5 : 74
            streak(114-228*q, (i ? i*43%91-45 : 0) + 63*q-31, -k, k*.28, i%4 ? ice : gold, sin(PI*q)*(i ? .68 : 1))
          }
          impact(0, 0, peak, 19, gold)
          break
        }
        case 'flare': {
          const rise = ease(.39, peak) * (1-ease(peak, .81))
          const radius = 8 + 2*sin(PI*p)
          const surface = ctx.createRadialGradient(-3,-4,0,0,0,radius)
          surface.addColorStop(0, '#fff1d3')
          surface.addColorStop(.68, '#eab17a')
          surface.addColorStop(1, '#a86445')
          halo(0,0,30+8*rise,gold,.16+.08*rise)
          oval(0,0,radius,radius,surface,.85)
          const angle = -2.35 + .48*p
          halo(radius*cos(angle),radius*sin(angle),4+9*rise,gold,.12+.58*rise)
          oval(0,0,radius+.6,radius+.6,'#ffebc9',.66*rise,.85,0,angle-.38,angle+.38)
          break
        }
        case 'nova': {
          const radius = 5+18*ease(.1,.43)-20*ease(.43,peak)
          halo(0,0,radius*2,ice); halo(0,0,86,violet,flash)
          line(-119,0,119,0,'#fff',flash,1.6)
          impact(0,0,peak,87,ice); impact(0,0,.64,56,violet)
          break
        }
        case 'lens': {
          const offset = 100*(p-peak)
          oval(0,0,21,21,dark)
          for (let i = 0; i < 7; i++) {
            const arc = .16 + 1.21*Math.exp(-phase*phase)
            const a = i*tau/7 + phase*.21, r = 29 + sin(a)*offset*.37
            oval(0,0,r,r,i%2 ? ice : gold,.8,1.8,0,a,a+arc)
            oval(0,0,r+3,r+3,violet,.45,.9,0,a,a+arc)
          }
          halo(offset, -26, 18, ice, .5+flash)
          break
        }
        case 'rift': {
          const gap = 19*Math.exp(-phase*phase*.8)
          for (const sign of [-1,1]) {
            ctx.beginPath(); ctx.moveTo(-108,34)
            for (let i=1; i<=18; i++) ctx.lineTo(i*12-108, 34-i*3.8+sin(i*13.6+time)*6 + sign*gap*sin(i*PI/18))
            paint(sign === 1 ? violet : ice, .2, 8); paint('#d7edff', .92, 1)
          }
          gate(0,0,21,violet,gap/19)
          break
        }
        case 'wormhole': {
          gate(0,0,52,violet,ease(.04,.32)*(1-ease(.75,.96)))
          ship('scout', 109*ease(peak,.94), -26*ease(peak,.94), 49*ease(.44,.68), -.24, sin(phase))
          impact(0,0,peak,36,ice)
          break
        }
        case 'blackhole': {
          halo(0,0,65,violet,.62)
          for (let i=0; i<48; i++) {
            const q=(p+i*.618)%1, a=q*13+i, r=106*(1-q)+12
            oval(0,0,r,r*.34,i%3 ? gold : ice,sin(q*PI),i%4 ? .72 : 2,-.27,a,a+.3)
          }
          const r = 84*(1-ramp(0,peak)), a=4*p
          rock(r*cos(a),r*.51*sin(a),9,time)
          oval(0,0,19,19,'#01030b'); oval(0,0,20,20,gold,.85,1.4)
          halo(0,-20,23,gold,flash)
          break
        }
        case 'cargo': {
          const sx = p*230-121, sy = 17*sin(p*5)
          ship('station',19, -48, 46)
          line(19,-48,sx,sy,mint,.82*flash)
          for (let i=0; i<3; i++) {
            const t = ramp(.4+i*.04, .62+i*.04)
            halo(19+(sx-19)*t, -48+(sy+48)*t, 4, mint, sin(PI*t))
          }
          ship('ark',sx,sy,62,.34*cos(p*5),sin(phase))
          break
        }
        case 'docking': {
          const sx = -105+103*ease(.1,peak)-75*ease(.8,1)
          for (const sign of [-1,1]) {
            const spread = 22-14*ease(.25,peak)+14*ease(.7,.86)
            line(32,sign*7,7,sign*spread,ice,.6,2)
            halo(7,sign*spread,6,mint)
          }
          ship('station',43,0,91); ship('ark',sx,0,42,0,0)
          halo(15,0,19,mint,flash)
          break
        }
        case 'jump': {
          for (let i=-1; i<=1; i++) {
            const q = ramp(.49+i*.08,.61+i*.08), sy=i*34
            const sx = -72+104*p-19*Math.abs(i)+q*q*112
            streak(sx,sy,102,0,ice,sin(q*PI))
            ship(i ? 'cruiser' : 'flagship',sx,sy,i ? 41 : 79,0,i*.2,1-q)
            impact(-16-19*Math.abs(i),sy,peak+i*.08,24,ice)
          }
          break
        }
        case 'train': {
          for (let i=0; i<4; i++) {
            const sx = -90+i*60
            oval(sx,32*sin(sx/60),9,19,ice,.42,.9,-.3)
          }
          for (let i=0; i<9; i++) {
            const sx = p*406-136-i*20, sy=32*sin(sx/60)
            if (Math.abs(sx)>129) continue
            const alpha = clamp((129-Math.abs(sx))/15)
            if (!i) ship('scout',sx,sy,30,Math.atan(.53*cos(sx/60)),0,alpha)
            else {
              const dy = 4*cos(sx/60)
              line(sx-8,sy-dy,sx+8,sy+dy,'#536f90',alpha,8)
              line(sx-6,sy-dy,sx+6,sy+dy,gold,alpha,1.8)
            }
          }
          break
        }
        case 'patrol': {
          ship('carrier',-68+p*126,0,67)
          for (const i of [-1,1]) {
            const a = phase+i*.35
            ship('fighter',86*sin(a),i*47*cos(a),25,Math.atan2(-i*47*sin(a),86*cos(a)),i*.55)
          }
          break
        }
        case 'escort': {
          const sx = -99 + 115*p + 99*ease(.58,.86)
          const ax = 38+91*(peak-p), ay = (p-peak)*93
          const dock = 1-ease(.79,.87)
          for (let i=0;i<7;i++) rock(116-i*9-p*68, i%2 ? 64-4*i : -63+i*4, 3+i*.58, time+i)
          if (p < peak) rock(ax,ay,18,time*.72)
          gate(95,0,41,ice,ease(.61,.78)*(1-ease(.87,.98)))
          ship('ark',sx,0,54*dock)
          for (const i of [-1,1]) {
            const split = ease(.22,.45)*(1-ease(.58,.8))
            const fx=sx-16+53*split, fy=i*(19+16*split)*(1-ease(.8,.92))
            ship('fighter',fx,fy,24, -i*.54*split, i*split,1-ease(.85,.94))
            if (p>=.45 && p<.58) {
              const q = ramp(.45, peak)
              line(fx,fy,fx+(ax-fx)*q,fy+(ay-fy)*q,ice,.93,1.4)
            }
          }
          impact(38,0,peak,52,gold)
          break
        }
        case 'salvo': {
          ship('cruiser',-67-6*flash,13,87,-.2)
          if (p < peak) rock(80,-17,16,time)
          halo(-29,5,19,ice,ease(.13,.45)*(1-ease(.52,.62)))
          if (p>.46 && p<.61) {
            const q = ramp(.46,peak)
            line(-29,5,-29+109*q,5-22*q,ice,.28,8)
            line(-29,5,-29+109*q,5-22*q,'#fff',1,1.5)
          }
          impact(80,-17,peak,52,gold)
          break
        }
        case 'battle': {
          for (const side of [-1,1]) {
            const sx = side*(114-34*sin(p*PI)), sy = side*21*sin(phase)
            ship(side<0 ? 'flagship':'cruiser',sx,sy,67,side<0 ? 0:PI,side*.33)
            for (let i=0; i<3; i++) {
              const at = peak+(i-1)*.19 + (side===1 ? .07 : 0)
              const q = ramp(at-.17,at)
              streak(sx*(1-2*q),sy*(1-2*q),-side*22,-sy*.32,side<0 ? ice : gold,sin(q*PI))
              impact(-sx,-sy,at,22,side<0 ? gold : ice)
            }
          }
          break
        }
        case 'echo': {
          // The moving gap in the dust is the only trace of the passing mass.
          const sx = 420*(p-peak)
          for (let i=0; i<180; i++) {
            const u = i*2.39996, x = 118*sin(u), y = 58*sin(31*u)+12*cos(5*u)
            const axis = y + .23*x - 10*sin(x*.028-time*.75)
            const pressure = Math.exp(-(((x-sx)/65)**2 + (axis/32)**2))
            const push = 44*pressure*Math.tanh(axis/7)
            oval(x+push*.23, y+push, .4+i%4*.16, .55, i%9 ? ice : gold, .24+.55*pressure)
          }
          for (let i=0; i<12; i++) {
            const x = -99+i*18
            const wave = Math.exp(-(((x-sx)/56)**2))
            const y = 9*sin(i*.6-time*.72)-.23*x
            for (const sign of [-1,1]) halo(x,y+sign*(9+28*wave),28,i%3 ? '#368ed4' : violet,.055+.12*wave)
          }
          const light = 1-ease(.29,.48)+ease(.62,.84)
          halo(0,0,37,ice,.38*light)
          halo(0,0,6,gold,light)
          break
        }
        case 'veil': {
          const drift = -48+115*p, breath = .5+.5*cos((p-peak)*tau*3)
          const spread = ease(0,.45)*(1-ease(.64,1))
          ctx.save(); ctx.translate(drift,12-32*p); ctx.rotate(-.32)
          for (let i=0; i<32; i++) {
            const a = i*2.4, color = i%3 ? violet : ice
            const x = cos(a)*37+9*sin(time*.6+a), y = sin(a)*22*spread
            const strength = .5+.5*cos(time*1.8+a)
            halo(x,y,18+14*strength,color,.05+.06*breath)
            halo(x,y,1.5+strength*2,color,.22+.65*strength)
            ctx.beginPath(); ctx.moveTo(x,y)
            for (let k=1; k<=24; k++) {
              const q = k/24
              const bend = sin(6*q-time+a*.2)*18 + sin(11*q+a)*6
              ctx.lineTo(x-q*(74+32*cos(a)),y+q*(bend+19*sin(a)))
            }
            paint(color,.06+.22*strength*spread,.55)
          }
          ctx.restore(); break
        }
        case 'swarm': {
          const lock = ease(.18,.49)*(1-ease(.65,.93))
          for (let i=0;i<33;i++) {
            const a=i*tau/33+time*.38
            const sx=106*sin(i*23+time)*(1-lock)+lock*55*cos(a)
            const sy=58*cos(i+time*2)*(1-lock)+lock*55*sin(a)
            line(sx-3,sy-3,sx,sy,mint,.84,1.5); line(sx,sy,sx+3,sy-3,ice,.84,1.5)
          }
          halo(0,0,63,mint,flash); break
        }
        case 'bloom': {
          const r=14+29*ease(.15,peak)*(1-ease(.7,1))
          for (let i=0;i<16;i++) {
            const a=i*tau/16+time*.32
            oval(r*cos(a),r*sin(a),r*.94,7+3*sin(a+time),i%2 ? mint : violet,.64,1.3,a+.25)
          }
          halo(0,0,r,mint); impact(0,0,peak,68,violet); break
        }
        case 'wreck': {
          ship('scout',-104+185*p,38,34,-.07)
          for (let i=0;i<16;i++) {
            const sx=i*37%173-85-26*p, sy=27*sin(i*14.1+time*.21)
            const a=time*(.32+i*.03)+i
            line(sx,sy,sx+cos(a)*(5+i),sy+sin(a)*(5+i),'#72849c',.88,2+i%4)
            if (i%4===0) halo(sx,sy,6,gold,.6+.4*sin(time*4+i))
          }
          line(-104+185*p,38,-74+140*p,-35,ice,ease(.18,.32)*(1-ease(.69,.8)),1.3)
          break
        }
        case 'beacon': {
          const a=time*1.7
          line(-13*cos(a),-13*sin(a),13*cos(a),13*sin(a),ice,1,6)
          halo(0,0,14+21*flash,gold)
          for (const start of [.11,.23,.35,peak,.66]) {
            const t=ramp(start,start+.38)
            oval(0,0,118*t,62*t,start===peak ? gold : ice,sin(PI*t),1.4,-.25)
          }
          break
        }
        case 'ruins': {
          for (let i=0;i<12;i++) {
            const a=i*tau/12+time*.09, r=76-34*ease(.13,peak)+8*ease(.68,.95)
            oval(0,0,r,r,'#53678a',.83,9,0,a,a+.38)
            oval(0,0,r-3,r-3,gold,ease(.37,peak),1.5,0,a,a+.27)
          }
          gate(0,0,32,mint,ease(.44,.6)*(1-ease(.78,.98)))
          ship('scout',-99+99*ease(.12,.76),21-21*ease(.12,.76),33*(1-ease(.65,.79)),-.22)
          break
        }
        case 'landing': {
          const sy=-69+86*ease(.12,peak), sx=-60+60*ease(.1,.46)
          oval(0,103,125,71,'#1c3150',1,0,0,PI,tau)
          oval(0,103,125,71,ice,.6,1,0,PI,tau)
          for (let i=0;i<7;i++) oval(i*23-69,47+(i*17)%16,8+i,3,dark,.72)
          halo(sx,sy+12,14,gold,1-ease(.49,peak))
          ship('scout',sx,sy,33,PI*1.5)
          for (const i of [-1,1]) {
            line(sx+6*i,sy+4,sx+15*i,sy+15,ice,.94,1.3)
            const q=ramp(peak,.78)
            oval(47*i*q,32-q*6,q*28,4,gold,sin(q*PI)*.52)
          }
          line(0,sy,0,sy-23*ease(.6,.73),ice,.84,1)
          halo(0,sy-23,6,mint,ease(.7,.77)); break
        }
      }
      ctx.restore()
    }
