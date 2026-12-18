// Factory fragment. The shared scene clock owns all timing and visibility.
function createDeepSky(canvas) {
  let gl
  try {
    gl = canvas.getContext('webgl', {
      alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power'
    })
  } catch { return null }
  if (!gl) return null

  const cleanup = []
  let closed = false
  function dispose() {
    if (closed) return
    closed = true
    if (!gl.isContextLost()) gl.useProgram(null)
    while (cleanup.length) cleanup.pop()()
  }
  function own(resource, release) {
    if (!resource) throw new Error('Sky resource allocation failed')
    cleanup.push(() => release.call(gl, resource))
    return resource
  }
  function program(vertex, fragment) {
    const handle = own(gl.createProgram(), gl.deleteProgram)
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type)
      if (!shader) throw new Error('Sky shader allocation failed')
      try {
        gl.shaderSource(shader, 'precision highp float;\n' + source)
        gl.compileShader(shader)
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader))
        gl.attachShader(handle, shader)
      } finally { gl.deleteShader(shader) }
    }
    gl.bindAttribLocation(handle, 0, 'point')
    gl.linkProgram(handle)
    if (!gl.getProgramParameter(handle, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(handle))
    const dims = gl.getUniformLocation(handle, 'dims')
    const clock = gl.getUniformLocation(handle, 'clock')
    return (w, h, ratio, quality, time, px, py) => {
      gl.useProgram(handle)
      gl.uniform4f(dims, w, h, ratio, quality)
      gl.uniform3f(clock, time, px, -py)
    }
  }

  // Coordinates in the sky shaders are y-up. dims.z is the backing scale,
  // so particle size, penumbrae and the limb remain stable across displays.
  const screen = `
    attribute vec2 point;
    varying vec2 uv;
    void main() {
      uv = .5 + .5 * point;
      gl_Position = vec4(point, 0., 1.);
    }`
  const common = `
    uniform vec4 dims;
    uniform vec3 clock;
    uniform sampler2D grain;
    varying vec2 uv;
    float field(vec2 p) { return texture2D(grain, p / 256.).r - .5; }
    float reading(vec2 p) {
      return smoothstep(.17, .38, abs(p.x - .56));
    }`
  const clouds = common + `
    void main() {
      float t = clock.x;
      vec2 p = uv + clock.yz * .004;
      float edge = reading(p);
      vec2 q = vec2(p.x * 7., p.y * 4.) + vec2(.016, -.008) * t;
      mat2 curl = mat2(1.65, 1.21, -1.21, 1.65);
      float gas = field(q) + .5 * field(curl * q);
      q = curl * curl * q + gas * 1.4;
      gas += .25 * field(q) + .13 * field(curl * q);
      if (dims.w > .5) gas += .07 * field(curl * curl * q) + .035 * field(q * 8.);
      float path = p.y - .08 - .64*p.x - .13*sin(6.8*p.x + .025*t) + gas*.28;
      float mist = exp(-abs(path)*6.) * (.35 + .65*edge);
      float strand = exp(-abs(path + .05)*23.) * (.52 + gas);
      float dust = smoothstep(.005, .095, abs(path + field(q * 2.) * .04));
      vec3 tint = mix(vec3(.026,.18,.35),vec3(.25,.12,.44),smoothstep(.16,.86,p.x+gas*.24));
      vec3 base = vec3(.013,.031,.063) + vec3(.004,.022,.036) * p.y;
      vec3 light = tint * mist * (.36 + gas*.6 + strand * .85) * (.26 + .74*dust);
      light += vec3(.34,.51,.61) * mist * max(0.,gas-.17) * strand;
      gl_FragColor = vec4(base + light * (.18 + .82*edge), 1.);
    }`

  const particleVertex = `
    attribute vec4 point;
    uniform vec4 dims;
    uniform vec3 clock;
    varying vec3 tint;
    varying float flare;
    void main() {
      float t = clock.x;
      float z = point.z;
      vec2 p = fract(point.xy + (vec2(-.65,.28) * t * (1. + z*5.) + clock.yz * (4.+z*18.)) / dims.xy);
      float quiet = smoothstep(.17,.38,abs(p.x-.56));
      float pulse = .76 + .24*sin(t*(.7 + 2.*point.w) + 53.*point.w);
      flare = step(.991, z) * quiet;
      float scale = 1. + 2.9*pow(z, 6.) + 14.*flare;
      gl_PointSize = max(1., scale * dims.z);
      gl_Position = vec4(p*2.-1., 0., 1.);
      tint = mix(vec3(.44,.74,1.),vec3(1.,.77,.5),smoothstep(.68,1.,point.w));
      tint *= (.15 + .85*quiet) * (.15 + .62*z*z + flare) * pulse;
    }`
  const particleFragment = `
    varying vec3 tint;
    varying float flare;
    void main() {
      vec2 p = abs(gl_PointCoord * 2. - 1.);
      float r = dot(p,p);
      float core = exp(-r * (4. + 94.*flare));
      float rays = exp(-p.x*p.y*140.) * max(0.,1.-length(p));
      gl_FragColor = vec4(tint * (core + flare * (.45*rays + .15*exp(-r*4.))), 1.);
    }`

  // The front and back of the ring are one tilted plane. Resolve occultation
  // analytically rather than sorting translucent ellipses through the planet.
  const systemVertex = `
    attribute vec2 point;
    uniform vec4 dims;
    uniform vec3 clock;
    varying vec2 uv;
    varying float feather;
    varying float visibility;
    void main() {
      float phase = fract((clock.x + 15.) / 90.);
      float approach = sin(min(phase / .8, 1.) * 3.14159265);
      visibility = smoothstep(0., .10, phase) * (1.-smoothstep(.70, .80, phase));
      float radius = min(dims.x*.055, dims.y*.116) * (.20 + .40*approach*approach);
      float anchor = mix(.055, .23, smoothstep(1.1, 1.76, dims.x / dims.y));
      vec2 center = vec2(anchor + .018*(phase-.4),.65 - .08*phase)*dims.xy + clock.yz*radius*.085;
      uv = point*2.22;
      feather = 1. / max(radius*dims.z,1.);
      gl_Position = vec4((center + uv*radius)/dims.xy*2.-1., 0., 1.);
    }`
  const systemFragment = common + `
    varying float feather;
    varying float visibility;
    const vec3 sun = vec3(.32,.84,-.44);
    const vec3 ice = vec3(.23,.66,1.);
    const vec3 fire = vec3(1.,.69,.38);
    float ringMass(float r) {
      return smoothstep(1.15,1.32,r) * (1.-smoothstep(1.93,2.02,r)) *
        (.15+.85*smoothstep(.017,.032,abs(r-1.69))) * (.45+.55*smoothstep(.01,.024,abs(r-1.4)));
    }
    void main() {
      float t = clock.x;
      float pitch = .255 + .024*sin(t*.125) + clock.z*.027;
      float rise = sqrt(1.-pitch*pitch);
      vec2 p = mat2(.9063,-.4226,.4226,.9063) * uv;
      float r = length(p);
      float a = 0.;
      vec3 col = vec3(0.);
      if (r < 1.95) {
        float halo = .32*exp(-abs(r-1.)*7.) + .07*exp(-abs(r-1.)*3.);
        col = ice * halo * max(.08, dot(p, sun.xy));
      }
      if (r < 1.+feather) {
        vec3 n = vec3(p, sqrt(max(0.,1.-r*r)));
        vec2 st = vec2(atan(n.x,max(.001,n.z)) * 5. + .32*t, asin(clamp(n.y,-1.,1.)) * 25.);
        float wav = field(st*.47) + .36*field(st*1.3);
        st.y += wav*2.1 + .75*sin(st.x*.85 + st.y*.24);
        float belt = field(st) + .47*field(st*vec2(3.,4.));
        if (dims.w>.5) belt += .28*field(st*vec2(8.,9.)) + .13*field(st*18.);
        float daylight = dot(n,sun);
        float lum = pow(max(0.,daylight),.64);
        float rim = pow(max(0.,1.-n.z),3.);
        vec3 haze = mix(ice, vec3(1.,.94,.87),smoothstep(.46,.95,daylight));
        vec3 face = vec3(.011,.029,.079) + ice*.06*(belt+.5);
        face += mix(vec3(.066,.29,.54),vec3(.37,.61,.73),smoothstep(-.06,.44,belt)) * lum;
        face += haze*(.84*rim + .18*lum)*(.28+lum);
        // Shadow cast on the lower cloud deck by the illuminated rings.
        vec3 plane = vec3(0.,rise,pitch);
        float s = -dot(n,plane)/dot(sun,plane);
        if (s > 0.) face *= 1.-.41*ringMass(length(n+sun*s));
        a = 1.-smoothstep(1.-feather,1.+feather,r);
        col = mix(col,face,a);
      }

      vec3 disc = vec3(p, -p.y*rise/pitch);
      float rr = length(disc);
      if (rr>1.15 && rr<2.02 && (p.y<0. || r>1.-feather)) {
        float theta = atan(disc.z,disc.x);
        float detail = field(vec2(rr*139.,.25)) + .52*field(vec2(rr*55.,.8));
        float streak = pow(max(0.,cos(2.*theta - t*.75)),12.);
        float mass = ringMass(rr) * clamp(.55 + detail*.78 + .11*sin(rr*90.), .1, 1.);
        if (p.y>0.) mass *= 1.-a;
        vec3 rings = mix(vec3(.31,.56,.81),vec3(1.,.78,.57),smoothstep(-.55,1.7,p.x));
        rings += .23*streak + .12*field(vec2(rr*134., theta*11.-t));
        float ray = max(0.,-dot(disc,sun));
        rings *= .18 + .82*smoothstep(.89,1.07,length(disc+sun*ray));
        col = mix(col,rings,mass);
        a += (1.-a)*mass;
      }

      vec2 light = p - normalize(sun.xy)*1.003;
      float flare = .018/(.014+dot(light,light)*7.) + .35*exp(-abs(light.y)*173.-abs(light.x)*4.);
      col += fire * flare * (.9+.1*sin(1.6*t));
      for (int i=0; i<2; ++i) {
        float side = float(i);
        float phi = mix(.139,-.21,side)*t + 1.1 + side*2.3;
        vec2 center = vec2(cos(phi),sin(phi)*.73) * (1.75-.32*side);
        float scale = .093-.043*side;
        vec2 q = (p-center)/scale;
        if (length(q) < 1.+feather/scale) {
          vec3 n = vec3(q,sqrt(max(0.,1.-dot(q,q))));
          float lit = max(0.,dot(n,sun));
          float m = 1.-smoothstep(1.-feather/scale,1.+feather/scale,length(q));
          vec3 rock = vec3(.026,.05,.11) + mix(vec3(.7,.83,1.),fire,side) * (lit*(.88+.35*field(q*7.))+.15*(1.-n.z));
          col = mix(col,rock,m);
          a += (1.-a)*m;
        }
      }
      float fade = smoothstep(2.,2.21,length(uv));
      gl_FragColor = vec4(col,a) * (1.-fade) * visibility;
    }`

  try {
    const background = program(screen, clouds)
    const particles = program(particleVertex, particleFragment)
    const planet = program(systemVertex, systemFragment)
    const maxSize = Math.min(4096, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE))
    if (!maxSize) throw new Error('Sky surface unavailable')
    let seed = 0xa73152
    function random() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      return seed / 4294967296
    }
    const texture = own(gl.createTexture(), gl.deleteTexture)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, texture)
    const bytes = Uint8Array.from({length: 256*256}, () => random()*256)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 256, 256, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, bytes)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    function buffer(data) {
      const handle = own(gl.createBuffer(), gl.deleteBuffer)
      gl.bindBuffer(gl.ARRAY_BUFFER, handle)
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
      return handle
    }
    const quad = buffer(new Float32Array([-1,-1, 1,-1, -1,1, 1,1]))
    const stars = buffer(Float32Array.from({ length: 4400 * 4 }, random))
    gl.enableVertexAttribArray(0)
    function draw(w, h, time, px = 0, py = 0, quality = 1) {
      if (closed || gl.isContextLost() || !(w > 0 && h > 0 && Number.isFinite(w*h + time + px + py))) return false
      const scale = Math.min(quality ? 1.35 : .85, maxSize/Math.max(w,h), Math.sqrt((quality ? 2600000 : 950000)/(w*h)))
      const width = Math.max(1, Math.floor(w*scale))
      const height = Math.max(1, Math.floor(h*scale))
      if (canvas.width !== width) canvas.width = width
      if (canvas.height !== height) canvas.height = height
      if (!gl.drawingBufferWidth || !gl.drawingBufferHeight) return false
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
      gl.disable(gl.BLEND)
      background(w,h,scale,quality,time,px,py)
      gl.bindBuffer(gl.ARRAY_BUFFER, quad)
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
      // Match the two CSS windows. Avoid sampling turbulent noise behind opaque UI.
      if (w >= 1360) {
        const port = Math.ceil((w / 2 - 572) * scale) + 2
        gl.enable(gl.SCISSOR_TEST)
        gl.scissor(Math.floor(264 * scale) - 1, 0, port, Math.ceil((h - 76) * scale) + 1)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
        gl.scissor(width - port, 0, port, Math.ceil(height * .46) + 1)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
        gl.disable(gl.SCISSOR_TEST)
      } else gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE)
      particles(w,h,scale,quality,time,px,py)
      gl.bindBuffer(gl.ARRAY_BUFFER, stars)
      gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0)
      const count = Math.min(quality ? 4400 : 1650, Math.ceil(w*h / (quality ? 510 : 1050)))
      gl.drawArrays(gl.POINTS, 0, count)
      if (w >= 720 && w/h >= 1.1 && (time + 15) % 90 < 72) {
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
        planet(w,h,scale,quality,time,px,py)
        gl.bindBuffer(gl.ARRAY_BUFFER, quad)
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      }
      return true
    }
    return { draw, dispose }
  } catch {
    dispose()
    return null
  }
}
