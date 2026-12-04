// WebGL scenes built with Three.js: hero arc, particle field, ribbon field, and two small tile scenes.
(function () {
  if (typeof THREE === 'undefined') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', e => {
    pointer.tx = (e.clientX / innerWidth) * 2 - 1;
    pointer.ty = -((e.clientY / innerHeight) * 2 - 1);
  }, { passive: true });

  const VIOLET = new THREE.Color('#8b5cf6');
  const LILAC = new THREE.Color('#c4b5fd');
  const CYAN = new THREE.Color('#22d3ee');

  // Shared soft round point sprite
  const pointFrag = `
    varying vec3 vColor; varying float vAlpha;
    void main(){
      vec2 c = gl_PointCoord - .5; float d = length(c);
      float a = smoothstep(.5, 0., d); a *= a;
      gl_FragColor = vec4(vColor, a * vAlpha);
    }`;

  // Generic scene runner: sizes to canvas, pauses when offscreen
  function mount(canvas, setup) {
    if (!canvas) return;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (err) { return; }
    renderer.setPixelRatio(DPR);
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    const api = setup(scene, camera);
    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      api.resize && api.resize(w, h);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    let visible = false, raf = 0;
    const clock = new THREE.Clock();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      api.update(clock.getElapsedTime(), pointer);
      renderer.render(scene, camera);
    };
    if (reduced) {
      api.update(4, pointer);
      renderer.render(scene, camera);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { clock.start(); loop(); }
      if (!visible && raf) { cancelAnimationFrame(raf); raf = 0; }
    });
    io.observe(canvas);
  }

  // 1) Hero: predictive arc of glowing particles over a horizon
  mount(document.getElementById('hero-gl'), (scene, camera) => {
    camera.position.set(0, 0, 10);
    const N = innerWidth < 700 ? 9000 : 18000;
    const pos = new Float32Array(N * 3), seed = new Float32Array(N), col = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const t = Math.random();
      const ang = Math.PI * (0.06 + 0.88 * t);
      const spread = Math.pow(Math.random(), 2.2) * (Math.random() < .5 ? -1 : 1);
      const r = 7 + spread * 0.9;
      pos[i * 3] = Math.cos(ang) * r * 1.35;
      pos[i * 3 + 1] = Math.sin(ang) * r * 0.62 - 5.6;
      pos[i * 3 + 2] = (Math.random() - .5) * 2.2;
      seed[i] = Math.random();
      const c = VIOLET.clone().lerp(CYAN, Math.pow(Math.sin(ang), 6)).lerp(LILAC, Math.random() * .35);
      col.set([c.r, c.g, c.b], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uSize: { value: 4.6 * DPR } },
      vertexShader: `
        attribute float seed; attribute vec3 color;
        uniform float uTime; uniform float uSize;
        varying vec3 vColor; varying float vAlpha;
        void main(){
          vec3 p = position;
          float w = uTime * (.25 + seed * .35) + seed * 40.;
          p.x += sin(w) * .12; p.y += cos(w * 1.3) * .12;
          p.y += sin(p.x * .6 + uTime * .8) * .18;
          vec4 mv = modelViewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * mv;
          float tw = .55 + .45 * sin(uTime * 2. + seed * 60.);
          gl_PointSize = max(1.5, uSize * (.5 + seed * 1.5) * (10. / -mv.z));
          vColor = color; vAlpha = 1. * tw;
        }`,
      fragmentShader: pointFrag
    });
    const pts = new THREE.Points(geo, mat);
    scene.add(pts);

    // Soft glow core behind the arc
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 20),
      new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 } },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
        fragmentShader: `
          varying vec2 vUv; uniform float uTime;
          void main(){
            vec2 p = (vUv - vec2(.5, .14)) * vec2(2.4, 3.4);
            float d = abs(length(p) - .62);
            float g = .05 / (d + .025) + .25 * exp(-d * 6.);
            g *= smoothstep(-.2, .5, p.y);
            vec3 c = mix(vec3(.55,.36,.96), vec3(.13,.83,.93), .5 + .5 * sin(uTime * .4 + p.x * 2.));
            gl_FragColor = vec4(c * g * .9, 1.) ;
          }`
      })
    );
    glow.position.z = -2;
    scene.add(glow);

    return {
      resize(w) { camera.position.z = w < 700 ? 15 : 10; },
      update(t, ptr) {
        mat.uniforms.uTime.value = t;
        glow.material.uniforms.uTime.value = t;
        pts.rotation.y = ptr.x * .18;
        pts.rotation.x = -ptr.y * .08;
        camera.position.y = ptr.y * .3;
        camera.lookAt(0, -1, 0);
      }
    };
  });

  // 2) Signal: flowing particle field
  mount(document.getElementById('signal-gl'), (scene, camera) => {
    camera.position.set(0, 3.2, 9);
    camera.lookAt(0, 0, 0);
    const X = 140, Z = 60, N = X * Z;
    const pos = new Float32Array(N * 3);
    let k = 0;
    for (let i = 0; i < X; i++) for (let j = 0; j < Z; j++) {
      pos[k++] = (i / (X - 1) - .5) * 26;
      pos[k++] = 0;
      pos[k++] = (j / (Z - 1) - .5) * 12;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uMouse: { value: new THREE.Vector2() }, uSize: { value: 3.6 * DPR } },
      vertexShader: `
        uniform float uTime; uniform vec2 uMouse; uniform float uSize;
        varying vec3 vColor; varying float vAlpha;
        void main(){
          vec3 p = position;
          float h = sin(p.x * .45 + uTime * .9) * .45 + cos(p.z * .6 + uTime * .7) * .35;
          float m = exp(-length(p.xz - uMouse * vec2(12., 5.)) * .35) * 1.4;
          p.y = h + m;
          vec4 mv = modelViewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uSize * (8. / -mv.z);
          float k = clamp((p.y + .8) / 2.4, 0., 1.);
          vColor = mix(vec3(.55,.36,.96), vec3(.13,.83,.93), k);
          vAlpha = .5 + k * .5;
        }`,
      fragmentShader: pointFrag
    });
    scene.add(new THREE.Points(geo, mat));
    return {
      update(t, ptr) {
        mat.uniforms.uTime.value = t;
        mat.uniforms.uMouse.value.set(-ptr.x, -ptr.y);
      }
    };
  });

  // 3) Ribbon field behind the contact form
  mount(document.getElementById('ribbon-gl'), (scene, camera) => {
    camera.position.set(0, 0, 10);
    const LINES = 46, SEG = 220;
    const group = new THREE.Group();
    const mats = [];
    for (let l = 0; l < LINES; l++) {
      const pos = new Float32Array(SEG * 3);
      for (let s = 0; s < SEG; s++) {
        pos[s * 3] = (s / (SEG - 1) - .5) * 30;
        pos[s * 3 + 1] = 0;
        pos[s * 3 + 2] = 0;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const f = l / (LINES - 1);
      const c = VIOLET.clone().lerp(CYAN, f);
      const mat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 }, uF: { value: f }, uColor: { value: c } },
        vertexShader: `
          uniform float uTime; uniform float uF; varying float vX;
          void main(){
            vec3 p = position;
            float t = uTime * .35;
            p.y = sin(p.x * .22 + t + uF * 2.2) * 2.2
                + sin(p.x * .5 - t * 1.4 + uF * 5.) * .5
                + (uF - .5) * 1.8;
            p.z = cos(p.x * .18 + t + uF * 3.) * 1.5;
            vX = position.x;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
          }`,
        fragmentShader: `
          uniform vec3 uColor; varying float vX;
          void main(){
            float a = smoothstep(15., 4., abs(vX)) * .55;
            gl_FragColor = vec4(uColor, a);
          }`
      });
      mats.push(mat);
      group.add(new THREE.Line(geo, mat));
    }
    group.rotation.z = -0.18;
    scene.add(group);
    return {
      update(t, ptr) {
        mats.forEach(m => (m.uniforms.uTime.value = t));
        group.rotation.x = ptr.y * .15;
        group.rotation.y = ptr.x * .12;
      }
    };
  });

  // 4) Tile scenes: animated 3D bars and a data wave
  document.querySelectorAll('.mini-gl').forEach(canvas => {
    const kind = canvas.dataset.scene;
    mount(canvas, (scene, camera) => {
      if (kind === 'bars') {
        camera.position.set(6, 5.5, 8);
        camera.lookAt(0, 1, 0);
        const bars = [];
        const geo = new THREE.BoxGeometry(.6, 1, .6);
        geo.translate(0, .5, 0);
        for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) {
          const f = i / 6;
          const mat = new THREE.MeshBasicMaterial({ color: VIOLET.clone().lerp(CYAN, f), transparent: true, opacity: .35 + .5 * f });
          const m = new THREE.Mesh(geo, mat);
          m.position.set((i - 3) * .95, 0, (j - 1.5) * .95);
          const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: LILAC, transparent: true, opacity: .5 }));
          m.add(edges);
          scene.add(m);
          bars.push({ m, i, j });
        }
        return {
          update(t) {
            bars.forEach(b => {
              const trend = .4 + b.i * .45;
              b.m.scale.y = Math.max(.1, trend + Math.sin(t * 1.4 + b.i * .6 + b.j * 1.1) * .45);
            });
            scene.rotation.y = Math.sin(t * .2) * .25;
          }
        };
      }
      // wave
      camera.position.set(0, 4, 9);
      camera.lookAt(0, 0, 0);
      const X = 70, Z = 26, N = X * Z, pos = new Float32Array(N * 3);
      let k = 0;
      for (let i = 0; i < X; i++) for (let j = 0; j < Z; j++) {
        pos[k++] = (i / (X - 1) - .5) * 14; pos[k++] = 0; pos[k++] = (j / (Z - 1) - .5) * 6;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 }, uSize: { value: 3. * DPR } },
        vertexShader: `
          uniform float uTime; uniform float uSize; varying vec3 vColor; varying float vAlpha;
          void main(){
            vec3 p = position;
            p.y = sin(p.x * .7 + uTime * 1.5) * .6 * cos(p.z * .5 + uTime * .6) + p.x * .12;
            vec4 mv = modelViewMatrix * vec4(p, 1.);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = uSize * (8. / -mv.z);
            float k = clamp((p.y + 1.2) / 2.6, 0., 1.);
            vColor = mix(vec3(.55,.36,.96), vec3(.13,.83,.93), k);
            vAlpha = .5 + k * .5;
          }`,
        fragmentShader: pointFrag
      });
      scene.add(new THREE.Points(geo, mat));
      return { update(t) { mat.uniforms.uTime.value = t; } };
    });
  });
})();
