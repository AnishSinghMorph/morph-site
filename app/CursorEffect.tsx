"use client";

import { useEffect, useRef } from "react";

/**
 * Orange "splash cursor" — a lightweight WebGL fluid simulation (the same
 * technique behind reactbits.dev's Splash Cursor / the classic
 * PavelDoGreat WebGL-Fluid-Simulation): velocity + dye fields advected
 * every frame, with vorticity confinement for the curling smoke look and
 * a pressure-projection step to keep the flow divergence-free. Pointer
 * movement injects velocity + dye "splats" tinted to the site's orange
 * accent; clicks inject a bigger burst.
 */

type GL = WebGLRenderingContext;

interface FBO {
  texture: WebGLTexture;
  fbo: WebGLFramebuffer;
  width: number;
  height: number;
  attach(id: number): number;
}

interface DoubleFBO {
  width: number;
  height: number;
  readonly read: FBO;
  readonly write: FBO;
  swap(): void;
}

class Program {
  gl: GL;
  program: WebGLProgram;
  uniforms: Record<string, WebGLUniformLocation | null> = {};

  constructor(gl: GL, vertexShader: WebGLShader, fragmentShader: WebGLShader) {
    this.gl = gl;
    this.program = gl.createProgram()!;
    gl.attachShader(this.program, vertexShader);
    gl.attachShader(this.program, fragmentShader);
    gl.linkProgram(this.program);
    if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(this.program) || "program link failed");
    }
    const uniformCount = gl.getProgramParameter(this.program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < uniformCount; i++) {
      const info = gl.getActiveUniform(this.program, i);
      if (!info) continue;
      this.uniforms[info.name] = gl.getUniformLocation(this.program, info.name);
    }
  }

  bind() {
    this.gl.useProgram(this.program);
  }
}

function compileShader(gl: GL, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) || "shader compile failed");
  }
  return shader;
}

const BASE_VERTEX = `
  precision highp float;
  attribute vec2 aPosition;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform vec2 texelSize;
  void main () {
    vUv = aPosition * 0.5 + 0.5;
    vL = vUv - vec2(texelSize.x, 0.0);
    vR = vUv + vec2(texelSize.x, 0.0);
    vT = vUv + vec2(0.0, texelSize.y);
    vB = vUv - vec2(0.0, texelSize.y);
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const COPY_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform sampler2D uTexture;
  void main () { gl_FragColor = texture2D(uTexture, vUv); }
`;

const CLEAR_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float value;
  void main () { gl_FragColor = value * texture2D(uTexture, vUv); }
`;

const SPLAT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTarget;
  uniform float aspectRatio;
  uniform vec3 color;
  uniform vec2 point;
  uniform float radius;
  void main () {
    vec2 p = vUv - point.xy;
    p.x *= aspectRatio;
    vec3 splat = exp(-dot(p, p) / radius) * color;
    vec3 base = texture2D(uTarget, vUv).xyz;
    gl_FragColor = vec4(base + splat, 1.0);
  }
`;

const ADVECTION_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uSource;
  uniform vec2 texelSize;
  uniform float dt;
  uniform float dissipation;
  void main () {
    vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
    vec4 result = texture2D(uSource, coord);
    gl_FragColor = dissipation * result;
  }
`;

const DIVERGENCE_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
  uniform sampler2D uVelocity;
  void main () {
    float L = texture2D(uVelocity, vL).x;
    float R = texture2D(uVelocity, vR).x;
    float T = texture2D(uVelocity, vT).y;
    float B = texture2D(uVelocity, vB).y;
    float div = 0.5 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
  }
`;

const CURL_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
  uniform sampler2D uVelocity;
  void main () {
    float L = texture2D(uVelocity, vL).y;
    float R = texture2D(uVelocity, vR).y;
    float T = texture2D(uVelocity, vT).x;
    float B = texture2D(uVelocity, vB).x;
    float vorticity = R - L - T + B;
    gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
  }
`;

const VORTICITY_SHADER = `
  precision highp float;
  varying vec2 vUv;
  varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
  uniform sampler2D uVelocity;
  uniform sampler2D uCurl;
  uniform float curlStrength;
  uniform float dt;
  void main () {
    float L = texture2D(uCurl, vL).x;
    float R = texture2D(uCurl, vR).x;
    float T = texture2D(uCurl, vT).x;
    float B = texture2D(uCurl, vB).x;
    float C = texture2D(uCurl, vUv).x;
    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= curlStrength * C;
    force.y *= -1.0;
    vec2 vel = texture2D(uVelocity, vUv).xy;
    gl_FragColor = vec4(vel + force * dt, 0.0, 1.0);
  }
`;

const PRESSURE_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;
  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    float div = texture2D(uDivergence, vUv).x;
    float pressure = (L + R + B + T - div) * 0.25;
    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
  }
`;

const GRADIENT_SUBTRACT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;
  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    vec2 vel = texture2D(uVelocity, vUv).xy;
    vel -= vec2(R - L, T - B);
    gl_FragColor = vec4(vel, 0.0, 1.0);
  }
`;

const DISPLAY_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTexture;
  void main () {
    vec3 c = texture2D(uTexture, vUv).rgb;
    gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
  }
`;

export default function CursorEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !fine) return;

    const gl = (canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false }) ||
      canvas.getContext("experimental-webgl", { alpha: true, premultipliedAlpha: false })) as GL | null;
    if (!gl) return;

    const halfFloat = gl.getExtension("OES_texture_half_float");
    gl.getExtension("OES_texture_half_float_linear");

    // Some platforms support creating a half-float *texture* but can't
    // actually render to one as a framebuffer attachment (they support the
    // texture format extension without EXT_color_buffer_half_float) — that
    // combination fails silently (a blank canvas, no JS error), so probe
    // for it explicitly and fall back to a plain byte texture if needed.
    const supportsRenderableHalfFloat = (() => {
      if (!halfFloat) return false;
      const testTexture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, testTexture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 4, 4, 0, gl.RGBA, halfFloat.HALF_FLOAT_OES, null);
      const testFbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, testFbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, testTexture, 0);
      const complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.deleteFramebuffer(testFbo);
      gl.deleteTexture(testTexture);
      return complete;
    })();
    const texType = supportsRenderableHalfFloat ? halfFloat!.HALF_FLOAT_OES : gl.UNSIGNED_BYTE;

    const SIM_RES = 128;
    const DYE_RES = 720;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // `width`/`height` stay in CSS pixels — every splat/pointer/aspect
    // calculation below is in that space. Only the canvas's backing store
    // and the GL viewport are scaled by devicePixelRatio, for a crisp
    // result on HiDPI displays; the element's on-screen box is already
    // pinned to the viewport via `position:fixed;inset:0` in CSS, so no
    // separate style width/height is needed.
    let width = window.innerWidth;
    let height = window.innerHeight;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    // fullscreen triangle-strip quad, shared by every pass
    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, BASE_VERTEX);
    const copyProgram = new Program(gl, vertexShader, compileShader(gl, gl.FRAGMENT_SHADER, COPY_SHADER));
    const clearProgram = new Program(gl, vertexShader, compileShader(gl, gl.FRAGMENT_SHADER, CLEAR_SHADER));
    const splatProgram = new Program(gl, vertexShader, compileShader(gl, gl.FRAGMENT_SHADER, SPLAT_SHADER));
    const advectionProgram = new Program(gl, vertexShader, compileShader(gl, gl.FRAGMENT_SHADER, ADVECTION_SHADER));
    const divergenceProgram = new Program(gl, vertexShader, compileShader(gl, gl.FRAGMENT_SHADER, DIVERGENCE_SHADER));
    const curlProgram = new Program(gl, vertexShader, compileShader(gl, gl.FRAGMENT_SHADER, CURL_SHADER));
    const vorticityProgram = new Program(gl, vertexShader, compileShader(gl, gl.FRAGMENT_SHADER, VORTICITY_SHADER));
    const pressureProgram = new Program(gl, vertexShader, compileShader(gl, gl.FRAGMENT_SHADER, PRESSURE_SHADER));
    const gradientSubtractProgram = new Program(gl, vertexShader, compileShader(gl, gl.FRAGMENT_SHADER, GRADIENT_SUBTRACT_SHADER));
    const displayProgram = new Program(gl, vertexShader, compileShader(gl, gl.FRAGMENT_SHADER, DISPLAY_SHADER));
    void copyProgram; // reserved for a future "clear to transparent" pass; unused today

    const blit = (target: FBO | null) => {
      if (target) {
        gl.viewport(0, 0, target.width, target.height);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      } else {
        // the default framebuffer's actual size is the DPR-scaled backing
        // store (canvas.width/height), not the CSS-pixel `width`/`height`
        // used everywhere else for splat/aspect math.
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    function createFBO(w: number, h: number): FBO {
      gl!.activeTexture(gl!.TEXTURE0);
      const texture = gl!.createTexture()!;
      gl!.bindTexture(gl!.TEXTURE_2D, texture);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
      gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, w, h, 0, gl!.RGBA, texType, null);

      const fbo = gl!.createFramebuffer()!;
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, fbo);
      gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, texture, 0);
      gl!.viewport(0, 0, w, h);
      gl!.clear(gl!.COLOR_BUFFER_BIT);

      return {
        texture,
        fbo,
        width: w,
        height: h,
        attach(id: number) {
          gl!.activeTexture(gl!.TEXTURE0 + id);
          gl!.bindTexture(gl!.TEXTURE_2D, texture);
          return id;
        },
      };
    }

    function createDoubleFBO(w: number, h: number): DoubleFBO {
      let fbo1 = createFBO(w, h);
      let fbo2 = createFBO(w, h);
      return {
        width: w,
        height: h,
        get read() { return fbo1; },
        get write() { return fbo2; },
        swap() {
          const tmp = fbo1;
          fbo1 = fbo2;
          fbo2 = tmp;
        },
      };
    }

    const velocity = createDoubleFBO(SIM_RES, SIM_RES);
    const dye = createDoubleFBO(DYE_RES, DYE_RES);
    const divergence = createFBO(SIM_RES, SIM_RES);
    const curlFBO = createFBO(SIM_RES, SIM_RES);
    const pressure = createDoubleFBO(SIM_RES, SIM_RES);

    const ACCENT: [number, number, number] = [1.0, 0.53, 0.0]; // #FF8800

    let pointerX = width / 2;
    let pointerY = height / 2;
    let moved = false;

    // Splat velocity/radius tuned in *normalized* UV space (0-1), matching
    // how the reference WebGL-Fluid-Simulation algorithm scales pointer
    // input — NOT raw pixel deltas. Using raw pixel deltas (e.g. a 100px
    // mouse jump) as the injected velocity was the bug behind the reported
    // jitter: on a 2000px-wide screen that's a huge, screen-size-dependent
    // impulse relative to what the pressure solve at SIM_RES was tuned
    // for, which destabilizes the simulation into visible noise.
    const SPLAT_FORCE = 3000;
    const MAX_NORMALIZED_DELTA = 0.06; // clamp any single-frame jump (fast flicks, re-entry after leaving the window)

    const splat = (xPx: number, yPx: number, dxPx: number, dyPx: number, strength = 1) => {
      const x = xPx / width;
      const y = 1 - yPx / height;
      let dx = (dxPx / width) * SPLAT_FORCE * strength;
      let dy = (dyPx / height) * SPLAT_FORCE * strength;
      const mag = Math.hypot(dx, dy);
      const maxMag = MAX_NORMALIZED_DELTA * SPLAT_FORCE * strength;
      if (mag > maxMag) {
        dx = (dx / mag) * maxMag;
        dy = (dy / mag) * maxMag;
      }

      splatProgram.bind();
      gl.uniform1i(splatProgram.uniforms.uTarget, velocity.read.attach(0));
      gl.uniform1f(splatProgram.uniforms.aspectRatio, width / height);
      gl.uniform2f(splatProgram.uniforms.point, x, y);
      gl.uniform3f(splatProgram.uniforms.color, dx, -dy, 0);
      gl.uniform1f(splatProgram.uniforms.radius, 0.0025);
      blit(velocity.write);
      velocity.swap();

      gl.uniform1i(splatProgram.uniforms.uTarget, dye.read.attach(0));
      gl.uniform3f(splatProgram.uniforms.color, ACCENT[0] * 0.18, ACCENT[1] * 0.18, ACCENT[2] * 0.18);
      blit(dye.write);
      dye.swap();
    };

    // Pointer events are only sampled here — the actual splat() GPU calls
    // happen once per animation frame inside the render loop below, not
    // synchronously in these handlers. Firing a full splat (two extra
    // full-canvas draw calls) directly from pointermove — which can fire
    // many times between animation frames on a high-poll-rate mouse or
    // trackpad — was the other half of the reported jitter: irregular,
    // un-paced GPU work fighting with the simulation's own frame cadence.
    let pendingDx = 0;
    let pendingDy = 0;
    let hasPendingMove = false;
    let pendingClicks: { x: number; y: number }[] = [];

    const onMove = (e: PointerEvent) => {
      const prevX = pointerX;
      const prevY = pointerY;
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!moved) {
        moved = true;
        return;
      }
      pendingDx += pointerX - prevX;
      pendingDy += pointerY - prevY;
      hasPendingMove = true;
    };

    const onDown = (e: PointerEvent) => {
      pendingClicks.push({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);

    let raf = 0;
    let lastTime = performance.now();
    const CURL_STRENGTH = 18;
    const VELOCITY_DISSIPATION = 0.98;
    const DENSITY_DISSIPATION = 0.975;
    const PRESSURE_ITERATIONS = 24;

    const step = (dt: number) => {
      gl.disable(gl.BLEND);

      curlProgram.bind();
      gl.uniform2f(curlProgram.uniforms.texelSize, 1 / SIM_RES, 1 / SIM_RES);
      gl.uniform1i(curlProgram.uniforms.uVelocity, velocity.read.attach(0));
      blit(curlFBO);

      vorticityProgram.bind();
      gl.uniform2f(vorticityProgram.uniforms.texelSize, 1 / SIM_RES, 1 / SIM_RES);
      gl.uniform1i(vorticityProgram.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(vorticityProgram.uniforms.uCurl, curlFBO.attach(1));
      gl.uniform1f(vorticityProgram.uniforms.curlStrength, CURL_STRENGTH);
      gl.uniform1f(vorticityProgram.uniforms.dt, dt);
      blit(velocity.write);
      velocity.swap();

      divergenceProgram.bind();
      gl.uniform2f(divergenceProgram.uniforms.texelSize, 1 / SIM_RES, 1 / SIM_RES);
      gl.uniform1i(divergenceProgram.uniforms.uVelocity, velocity.read.attach(0));
      blit(divergence);

      clearProgram.bind();
      gl.uniform1i(clearProgram.uniforms.uTexture, pressure.read.attach(0));
      gl.uniform1f(clearProgram.uniforms.value, 0.8);
      blit(pressure.write);
      pressure.swap();

      pressureProgram.bind();
      gl.uniform2f(pressureProgram.uniforms.texelSize, 1 / SIM_RES, 1 / SIM_RES);
      gl.uniform1i(pressureProgram.uniforms.uDivergence, divergence.attach(0));
      for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
        gl.uniform1i(pressureProgram.uniforms.uPressure, pressure.read.attach(1));
        blit(pressure.write);
        pressure.swap();
      }

      gradientSubtractProgram.bind();
      gl.uniform2f(gradientSubtractProgram.uniforms.texelSize, 1 / SIM_RES, 1 / SIM_RES);
      gl.uniform1i(gradientSubtractProgram.uniforms.uPressure, pressure.read.attach(0));
      gl.uniform1i(gradientSubtractProgram.uniforms.uVelocity, velocity.read.attach(1));
      blit(velocity.write);
      velocity.swap();

      advectionProgram.bind();
      gl.uniform2f(advectionProgram.uniforms.texelSize, 1 / SIM_RES, 1 / SIM_RES);
      gl.uniform1i(advectionProgram.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(advectionProgram.uniforms.uSource, velocity.read.attach(0));
      gl.uniform1f(advectionProgram.uniforms.dt, dt);
      gl.uniform1f(advectionProgram.uniforms.dissipation, VELOCITY_DISSIPATION);
      blit(velocity.write);
      velocity.swap();

      gl.uniform1i(advectionProgram.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(advectionProgram.uniforms.uSource, dye.read.attach(1));
      gl.uniform1f(advectionProgram.uniforms.dissipation, DENSITY_DISSIPATION);
      blit(dye.write);
      dye.swap();
    };

    const render = () => {
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.enable(gl.BLEND);
      displayProgram.bind();
      gl.uniform1i(displayProgram.uniforms.uTexture, dye.read.attach(0));
      blit(null);
    };

    const loop = () => {
      const now = performance.now();
      // Tighter cap than before (1/60s vs 1/30s) — larger timesteps make
      // the pressure/vorticity passes less stable at this resolution and
      // were contributing to the reported jitter.
      const dt = Math.min((now - lastTime) / 1000, 1 / 60);
      lastTime = now;

      if (hasPendingMove) {
        splat(pointerX, pointerY, pendingDx, pendingDy, 1);
        pendingDx = 0;
        pendingDy = 0;
        hasPendingMove = false;
      }
      if (pendingClicks.length > 0) {
        for (const { x, y } of pendingClicks) {
          for (let i = 0; i < 6; i++) {
            const angle = (i / 6) * Math.PI * 2;
            splat(x, y, Math.cos(angle) * 40, Math.sin(angle) * 40, 1.4);
          }
        }
        pendingClicks = [];
      }

      step(dt);
      render();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-effect" aria-hidden="true" />;
}
