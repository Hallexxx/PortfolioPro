export default function start(signal) {
const addEventListener = (type, listener, options) => window.addEventListener(type, listener, { ...options, signal });
// Une vue à 360 degrés, montrée dans deux lentilles de casque ou en plein écran. WebGL seul, sans bibliothèque.
// Sans ce fichier ou sans carte graphique, l'image fixe du bloc reste affichée.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
  const VERTEX = '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FRAGMENT = `#version 300 es
precision highp float;
uniform vec4 box;uniform float m,k,lens,flatView,xr;uniform vec3 touch;uniform mat3 head;uniform vec4 proj;uniform sampler2D a,b;
out vec4 color;
const float PI=3.14159265;
vec3 look(sampler2D t,vec3 d){
  vec2 uv=vec2(atan(d.x,-d.z)/(2.*PI)+.5,asin(clamp(d.y,-1.,1.))/PI+.5);
  // La couture derrière la tête : on prend la dérivée la plus courte des deux.
  float other=fract(uv.x+.5);
  vec2 dx=dFdx(uv),dy=dFdy(uv);float ox=dFdx(other),oy=dFdy(other);
  if(abs(ox)<abs(dx.x))dx.x=ox;if(abs(oy)<abs(dy.x))dy.x=oy;
  return textureGrad(t,uv,dx,dy).rgb;
}
vec3 view(vec3 d){
  d=normalize(d);
  if(k<=0.)return look(a,d);
  // La nouvelle matière s'étend depuis l'endroit touché, bordée d'un fil jaune.
  float angle=acos(clamp(dot(d,touch),-1.,1.)),front=k*3.5-.12;
  vec3 c=angle<front?look(b,d):look(a,d);
  vec3 side=normalize(cross(touch,abs(touch.y)>.9?vec3(1.,0.,0.):vec3(0.,1.,0.)));
  float turn=atan(dot(d,cross(side,touch)),dot(d,side));
  float dash=step(.36,fract(turn*max(floor(sin(clamp(front,.05,3.1))*26.),4.)/PI));
  float thread=1.-smoothstep(.006,.011,abs(angle-front+.03));
  return mix(c,vec3(.914,.722,.141),thread*dash);
}
void main(){
  vec2 px=gl_FragCoord.xy-box.xy;
  if(xr>.5){vec2 n=px/box.zw*2.-1.;color=vec4(view(head*vec3((n+proj.zw)/proj.xy,-1.)),1.);return;}
  vec2 p=(px-.5*box.zw)/box.w*2.;float wide=box.z/box.w;
  float small=min(wide*.485,.9),shut=smoothstep(0.,.62,m),r=mix(length(vec2(wide,1.))+.05,small,shut),c=small*1.03*shut,eye=p.x<0.?-1.:1.;
  vec2 q=p-vec2(c*eye,0.);float d=length(q);
  // Les deux images se rejoignent d'abord, les deux cercles s'ouvrent ensuite sur une vue unique.
  float two=smoothstep(.55,1.,m);
  vec2 l=p-vec2(c*eye*two,0.);
  float s=mix(flatView,lens/small,two);
  vec2 w=l*s*(1.+two*.12*dot(l,l)/(small*small));
  vec3 col=view(head*vec3(w,-1.));
  float edge=2.5/box.w,inside=1.-smoothstep(r-edge,r+edge,d);
  col*=1.-shut*.75*smoothstep(r*.72,r,d);
  vec3 out_=vec3(.043,.051,.055)+m*.05*exp(-9.*max(d-r,0.));
  out_+=m*.16*(1.-smoothstep(.0,.012,abs(d-r-.028)));
  color=vec4(mix(out_,col,inside),1.);
}`;

  document.querySelectorAll('[data-regard]').forEach((root) => {
    const stage = root.querySelector('.regard-scene');
    const still = stage.querySelector('img');
    const modes = [...root.querySelectorAll('[data-mode]')];
    const enter = root.querySelector('[data-casque]');
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, xrCompatible: true });
    const state = { yaw: Number(root.dataset.yaw || 0), pitch: Number(root.dataset.pitch || 0), m: Number(root.dataset.m || 0), aim: Number(root.dataset.m || 0), k: 0, spinX: 0, spinY: 0 };
    let ready = false;
    let running = false;
    let session = null;
    const mark = () => modes.forEach((button) => button.setAttribute('aria-pressed', String((button.dataset.mode === 'casque') === state.aim > 0.5)));
    mark();
    if (!gl) { root.classList.add('sans-3d'); return; }

    const compile = (type, source) => { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); return s; };
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program)); root.classList.add('sans-3d'); return; }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, 'p');
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const at = (name) => gl.getUniformLocation(program, name);
    const u = Object.fromEntries(['box', 'm', 'k', 'lens', 'flatView', 'xr', 'touch', 'head', 'proj', 'a', 'b'].map((name) => [name, at(name)]));
    const textures = [gl.createTexture(), gl.createTexture()];
    gl.uniform1i(u.a, 0);
    gl.uniform1i(u.b, 1);

    // Colonnes d'une rotation : d'abord la tête vers le haut ou le bas, puis autour de soi.
    const turn = (yaw, pitch) => {
      const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
      return [cy, 0, sy, -sy * sp, cp, cy * sp, -sy * cp, -sp, cy * cp];
    };
    const toward = (yaw, pitch) => { const r = turn(yaw, pitch); return [-r[6], -r[7], -r[8]]; };
    let touch = toward(state.yaw, state.pitch);
    const half = Number(root.dataset.angle || 58) / 2;
    const common = () => { gl.uniform1f(u.k, state.k); gl.uniform3fv(u.touch, touch); };

    const draw = () => {
      if (session || !ready) return;
      const ratio = Math.min(devicePixelRatio, 2);
      const w = Math.round(stage.clientWidth * ratio);
      const h = Math.round(stage.clientHeight * ratio);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      gl.uniform4f(u.box, 0, 0, w, h);
      gl.uniform1f(u.xr, 0);
      gl.uniform1f(u.m, state.m * state.m * (3 - 2 * state.m));
      // En portrait, on garde assez de largeur pour voir le volant et la planche.
      gl.uniform1f(u.flatView, Math.tan((Math.max(half, w < h ? half * 1.35 : 0) * Math.PI) / 180));
      gl.uniform1f(u.lens, Math.tan((42 * Math.PI) / 180));
      gl.uniformMatrix3fv(u.head, false, turn(state.yaw, state.pitch));
      common();
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    let held = false;
    let last = 0;
    const tick = (now) => {
      const step = Math.min(Math.max((now - last) / 16.7, 0.2), 3); // la première image peut porter un temps antérieur au réveil
      last = now;
      if (!held) {
        state.yaw += state.spinX * step;
        state.pitch = clamp(state.pitch + state.spinY * step, -1.25, 1.25);
        state.spinX *= 0.93 ** step;
        state.spinY *= 0.93 ** step;
      }
      state.m = calm ? state.aim : state.m + (state.aim - state.m) * (1 - 0.9 ** step);
      if (Math.abs(state.aim - state.m) < 0.001) state.m = state.aim;
      if (state.k > 0) {
        state.k = calm ? 1 : state.k + step / 84;
        if (state.k >= 1) { textures.reverse(); bind(); state.k = 0; next(); }
      }
      draw();
      running = held || state.k > 0 || state.m !== state.aim || Math.abs(state.spinX) + Math.abs(state.spinY) > 0.00005;
      if (running) requestAnimationFrame(tick);
    };
    const wake = () => { if (!running && !session) { running = true; last = performance.now(); requestAnimationFrame(tick); } };
    const bind = () => textures.forEach((texture, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, texture); });

    const upload = async (slot, src) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      const max = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), innerWidth < 900 ? 4096 : 8192);
      let source = image;
      if (image.naturalWidth > max) {
        source = document.createElement('canvas');
        source.width = max;
        source.height = max / 2;
        source.getContext('2d').drawImage(image, 0, 0, max, max / 2);
      }
      gl.activeTexture(gl.TEXTURE0 + slot);
      gl.bindTexture(gl.TEXTURE_2D, textures[slot]);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };

    // Une seule vue se charge à la fois ; la dernière demandée gagne.
    let shown = root.dataset.src;
    let wanted = null;
    let busy = true;
    const next = async () => {
      if (!wanted || wanted === shown) { busy = false; wanted = null; return; }
      busy = true;
      const src = wanted;
      wanted = null;
      root.classList.add('charge');
      try {
        await upload(1, src);
        shown = src;
        touch = toward(state.yaw, state.pitch - 0.35);
        state.k = 0.001;
        root.classList.remove('charge');
        if (!session) wake();
      } catch { root.classList.remove('charge'); busy = false; }
    };
    root.regard = {
      montrer(src) { wanted = src; if (!busy) next(); },
      mode(value, now) { state.aim = value; if (now) state.m = value; mark(); if (now) draw(); else wake(); },
    };

    new IntersectionObserver(async (entries, observer) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      try {
        await upload(0, shown);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, textures[1]);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
        ready = true;
        still.after(canvas);
        root.classList.add('pret');
        draw();
        next();
      } catch { root.classList.add('sans-3d'); }
    }, { rootMargin: '80% 0px' }).observe(stage);

    // La main fait tourner la tête. Le défilement vertical de la page reste libre au doigt.
    let from = null;
    let touching = false;
    const hold = (event) => {
      held = true;
      stage.setPointerCapture(event.pointerId);
      root.classList.add('tourne');
      wake();
    };
    stage.addEventListener('pointerdown', (event) => {
      if (event.button || !ready) return;
      from = [event.clientX, event.clientY];
      if (event.pointerType === 'touch') { touching = true; state.spinX = state.spinY = 0; } else hold(event);
    });
    stage.addEventListener('pointermove', (event) => {
      if (touching && !held) {
        // Au doigt, la vue ne tourne qu'après un vrai geste de côté : faire défiler la page ne la bouge pas.
        const [x, y] = [Math.abs(event.clientX - from[0]), Math.abs(event.clientY - from[1])];
        if (Math.max(x, y) < 8) return;
        if (y > x) { touching = false; return; }
        from = [event.clientX, event.clientY];
        hold(event);
      }
      if (!held) return;
      const per = ((half * 2 * Math.PI) / 180) / stage.clientHeight;
      const dx = (from[0] - event.clientX) * per;
      const dy = (event.clientY - from[1]) * per;
      from = [event.clientX, event.clientY];
      state.yaw += dx;
      state.pitch = clamp(state.pitch + dy, -1.25, 1.25);
      if (!calm) { state.spinX = state.spinX * 0.6 + dx * 0.4; state.spinY = state.spinY * 0.6 + dy * 0.4; }
    });
    ['pointerup', 'pointercancel'].forEach((name) => stage.addEventListener(name, () => { held = touching = false; root.classList.remove('tourne'); }));
    stage.addEventListener('keydown', (event) => {
      const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[event.key];
      if (!move || !ready) return;
      event.preventDefault();
      if (calm) { state.yaw += move[0] * 0.14; state.pitch = clamp(state.pitch + move[1] * 0.1, -1.25, 1.25); draw(); return; }
      state.spinX += move[0] * 0.012;
      state.spinY += move[1] * 0.009;
      wake();
    });
    modes.forEach((button) => button.addEventListener('click', () => { root.dataset.choisi = '1'; root.regard.mode(button.dataset.mode === 'casque' ? 1 : 0); }));
    addEventListener('resize', () => { if (ready) draw(); });

    // Dans un vrai casque : la même vue, tout autour.
    navigator.xr?.isSessionSupported('immersive-vr').then((yes) => { if (yes && enter) enter.hidden = false; }, () => {});
    enter?.addEventListener('click', async () => {
      if (!ready || session) return;
      session = await navigator.xr.requestSession('immersive-vr').catch(() => null);
      if (!session) return;
      await gl.makeXRCompatible();
      const layer = new XRWebGLLayer(session, gl);
      session.updateRenderState({ baseLayer: layer });
      const space = await session.requestReferenceSpace('local');
      const facing = turn(state.yaw, 0);
      const mul = (p, q) => [0, 1, 2].flatMap((c) => [0, 1, 2].map((r) => p[r] * q[c * 3] + p[r + 3] * q[c * 3 + 1] + p[r + 6] * q[c * 3 + 2]));
      const frame = (_, view) => {
        session.requestAnimationFrame(frame);
        const pose = view.getViewerPose(space);
        if (!pose) return;
        if (state.k > 0) { state.k += 0.012; if (state.k >= 1) { textures.reverse(); bind(); state.k = 0; next(); } }
        gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
        common();
        gl.uniform1f(u.xr, 1);
        pose.views.forEach((eye) => {
          const { x, y, width, height } = layer.getViewport(eye);
          const t = eye.transform.matrix;
          const p = eye.projectionMatrix;
          gl.viewport(x, y, width, height);
          gl.uniform4f(u.box, x, y, width, height);
          gl.uniform4f(u.proj, p[0], p[5], p[8], p[9]);
          gl.uniformMatrix3fv(u.head, false, mul(facing, [t[0], t[1], t[2], t[4], t[5], t[6], t[8], t[9], t[10]]));
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        });
      };
      session.requestAnimationFrame(frame);
      session.addEventListener('end', () => { session = null; gl.bindFramebuffer(gl.FRAMEBUFFER, null); running = false; draw(); wake(); });
    });
  });
})();

}
