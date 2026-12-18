      // The scene bus lives upstream of the existing master/limiter. Carrier
      // mechanisms bypass this bus so a launch can duck nearby traffic.
      let sceneBed = null
      const sceneTracks = new Map()
      const mechanicalScenes = new Set(['deploy', 'recall', 'dock'])

      function duckScene() {
        if (!audio || !master || audio.state !== 'running') return
        if (!sceneBed) {
          sceneBed = audio.createGain()
          sceneBed.connect(master)
        }
        const now = audio.currentTime
        const gain = sceneBed.gain
        if (gain.cancelAndHoldAtTime) gain.cancelAndHoldAtTime(now)
        else {
          const current = gain.value
          gain.cancelScheduledValues(now)
          gain.setValueAtTime(current, now)
        }
        gain.linearRampToValueAtTime(.19, now + .035)
        gain.setValueAtTime(.19, now + .46)
        gain.linearRampToValueAtTime(1, now + .88)
      }

      function stopScene() {
        for (const stop of sceneTracks.values()) stop()
        sceneBed?.disconnect()
        sceneBed = null
      }

      // The renderer emits a single start event. Each score has three beats
      // (discovery, peak, departure) on its normalized timeline. Negative
      // frequencies denote band-pass sweeps over the shared noise buffer.
      const sceneScores = new Map(Object.entries({
        eclipse:   [[220, 146], [98, 73, 147], [294, 440]],
        meteors:   [[-1700, -740], [1244, 416, 988, 622], [-900, -220]],
        flare:     [[165, 196], [330, 392], [247, 196]],
        nova:      [[392, 784], [-2200, -96, 92], [1318, 659]],
        lens:      [[494, 523], [659, 622, 660], [392, 371]],
        rift:      [[-180, -840], [980, 132, -940], [277, 98]],
        wormhole:  [[310, 930], [523, 131, 784], [262, 1046]],
        blackhole: [[208, 98], [147, 58, -365], [110, 49]],
        cargo:     [[98, 110], [146, 123, 73], [98, 65]],
        docking:   [[440, 554], [128, 69, -520], [659, 660]],
        jump:      [[110, 220], [196, 1175, -1550], [880, 352]],
        train:     [[330, 392], [247, 196, 294, 247], [196, 147]],
        patrol:    [[494, 587], [392, 220, 330], [247, 185]],
        escort:    [[440, 587], [1420, 185, -1250], [170, 1046]],
        salvo:     [[196, 294], [986, 230, 1175, 880], [110, 64]],
        battle:    [[-550, -320], [1180, 146, -900, 98], [-430, -136]],
        echo:      [[110, 83], [82, 55, 123], [98, 65]],
        veil:      [[392, 440], [587, 659, 880], [494, 330]],
        swarm:     [[311, 370], [622, 932, 466, 784], [740, 494]],
        bloom:     [[392, 494], [523, 784, 988, 1175], [880, 1046]],
        wreck:     [[-300, -120], [155, 116, 311], [-660, -260]],
        beacon:    [[784, 784], [988, 988, 784, 988], [659, 659]],
        ruins:     [[130, 196], [261, 392, 523], [196, 130]],
        landing:   [[247, 196], [-650, -180, 82], [330, 440]]
      }))

      function sceneAudio(name, pan = 0, distance = .55, duration = 2.4) {
        const score = sceneScores.get(name)
        const mechanical = mechanicalScenes.has(name)
        if (!score && !mechanical && name !== 'flyby') return
        if (!audio || !master || audio.state !== 'running' || !enabled || !installed || !unlocked) return
        if (typeof document !== 'undefined' && document.hidden) return
        if (sceneTracks.has(name)) return
        if (mechanical) {
          for (const other of mechanicalScenes) sceneTracks.get(other)?.()
          duckScene()
        } else if (sceneTracks.size >= 3) return

        const clamp = (v, lo, hi, fallback) => Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : fallback
        const span = clamp(duration, .3, 24, 2.4)
        const depth = clamp(distance, 0, 1, .55)
        const bearing = clamp(pan, -1, 1, 0) * (.89 - .32 * depth)
        const context = audio
        const start = context.currentTime + .018
        const stages = []
        const sources = new Set()
        const connect = (node, output) => {
          stages.push(node)
          node.connect(output)
          return node
        }
        const stop = () => {
          if (sceneTracks.get(name) !== stop) return
          sceneTracks.delete(name)
          for (const source of sources) {
            source.onended = null
            if (context.state !== 'closed') source.stop()
          }
          sources.clear()
          for (const node of stages) node.disconnect?.()
          stages.length = 0
        }
        sceneTracks.set(name, stop)
        try {
          if (!mechanical && !sceneBed) {
            sceneBed = context.createGain()
            sceneBed.connect(master)
          }
          const level = connect(context.createGain(), mechanical ? master : sceneBed)
          level.gain.value = (mechanical ? .048 : .029) / (1 + 3.6 * depth * depth)
          const lowpass = connect(context.createBiquadFilter(), level)
          lowpass.type = 'lowpass'
          lowpass.frequency.value = 4600 * Math.pow(.16, depth)
          lowpass.Q.value = .45
          const stereo = context.createStereoPanner ? connect(context.createStereoPanner(), lowpass) : null
          if (stereo) stereo.pan.value = bearing

          function voice(at, length, from, to, volume, attack = .13, passing = false) {
            const t = start + at * span
            const d = Math.min(length, (1 - at) * span)
            const air = from < 0 && noiseBuffer
            const source = air ? context.createBufferSource() : context.createOscillator()
            const env = connect(context.createGain(), stereo || lowpass)
            env.gain.setValueAtTime(.0001, t)
            env.gain.linearRampToValueAtTime(volume, t + d * attack)
            if (passing) env.gain.linearRampToValueAtTime(volume * .58, t + d * .65)
            env.gain.exponentialRampToValueAtTime(.0001, t + d)
            let pitch
            if (air) {
              source.buffer = noiseBuffer
              source.loop = true
              const band = connect(context.createBiquadFilter(), env)
              band.type = 'bandpass'
              band.Q.value = 1.2
              pitch = band.frequency
              connect(source, band)
            } else {
              source.type = mechanical ? 'triangle' : 'sine'
              pitch = source.frequency
              connect(source, env)
            }
            pitch.setValueAtTime(Math.abs(from), t)
            if (passing) {
              pitch.linearRampToValueAtTime(Math.abs(from) * .98, t + .38*d)
              pitch.exponentialRampToValueAtTime(Math.abs(to) * 1.02, t + .62*d)
            }
            pitch.exponentialRampToValueAtTime(Math.abs(to), t + d)
            source.onended = () => {
              sources.delete(source)
              if (!sources.size) stop()
            }
            source.start(t)
            sources.add(source)
            source.stop(t + d + .006)
          }

          if (name === 'flyby') {
            const side = bearing || -.78
            if (stereo) {
              stereo.pan.setValueAtTime(side, start)
              stereo.pan.linearRampToValueAtTime(side*.74, start + span*.31)
              stereo.pan.linearRampToValueAtTime(-side*.74, start + span*.69)
              stereo.pan.linearRampToValueAtTime(-side, start + span)
            }
            const shift = .23 - depth*.15
            voice(0, span, 178*(1+shift), 178*(1-shift), .72, .48, true)
            voice(0, span, -1420*(1+shift), -1420*(1-shift), .95, .48, true)
          } else if (mechanical) {
            const outbound = name === 'deploy'
            voice(0, span*.95, outbound ? 62 : 130, outbound ? 130 : 62, .52, .32)
            voice(.13, span*.55, outbound ? -210 : -980, outbound ? -980 : -210, .83, .25)
            for (const at of [outbound ? .23 : .61, outbound ? .31 : .69]) {
              voice(at, .15, -1900, -370, .85, .04)
              voice(at, .19, 182, 73, .46, .04)
            }
            voice(.83, .36, name === 'dock' ? 440 : 392, outbound ? 784 : 294, .22)
          } else {
            score.forEach(([from, to, ...accents], i) => {
              const at = [.12, .55, .84][i]
              const subtle = name === 'echo' || name === 'veil'
              const length = subtle ? 1.65 : name === 'beacon' ? .21 : .78
              const gain = name === 'flare' ? .32 : subtle ? .65 : 1
              voice(at, length, from, to, (i === 1 ? .88 : .48) * gain, length > 1 ? .38 : .12)
              accents.forEach((hz, j) => voice(at + (j+1)*.028, .36, hz, hz*(hz < 0 ? .2 : .96), .45))
            })
          }
          return stop
        } catch {
          stop()
        }
      }
