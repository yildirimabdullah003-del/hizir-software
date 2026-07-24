"use client";

import { useEffect, useRef } from "react";

/**
 * İmza gradyan mesh — Stripe/Linear dilinde canlı, yavaşça akan bir renk
 * dokusu (ham WebGL fragment shader; bağımlılık yok). Beş renk noktası
 * zamanla süzülür, gaussian ağırlıkla harmanlanır ve açık zemine karışır;
 * kenarlara doğru beyaza erir ki hero metni okunaklı kalsın.
 *
 * Sağlamlık: WebGL yoksa sessizce boş kalır (üstteki CSS gradyan devrede);
 * sekme gizli/görünmez veya reduced-motion iken durur (pil/performans).
 */
export function HeroGradientMesh({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl =
      canvas.getContext("webgl", { antialias: true, alpha: true }) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (!gl) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const vert = `
      attribute vec2 a_pos;
      void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
    `;
    const frag = `
      precision highp float;
      uniform vec2 u_res;
      uniform float u_time;

      vec3 mesh(vec2 uv, float t) {
        vec2 p0 = vec2(0.22 + 0.16*sin(t*0.20), 0.30 + 0.13*cos(t*0.16));
        vec2 p1 = vec2(0.82 + 0.13*cos(t*0.18), 0.24 + 0.16*sin(t*0.23));
        vec2 p2 = vec2(0.62 + 0.16*sin(t*0.14), 0.72 + 0.13*cos(t*0.19));
        vec2 p3 = vec2(0.30 + 0.14*cos(t*0.21), 0.76 + 0.15*sin(t*0.13));
        vec2 p4 = vec2(0.52 + 0.11*sin(t*0.17), 0.50 + 0.11*cos(t*0.24));

        vec3 c0 = vec3(0.169, 0.349, 1.000); // accent mavi
        vec3 c1 = vec3(0.486, 0.361, 1.000); // mor
        vec3 c2 = vec3(0.133, 0.827, 0.933); // camgöbeği
        vec3 c3 = vec3(0.960, 0.640, 0.780); // yumuşak pembe
        vec3 c4 = vec3(0.290, 0.520, 1.000); // açık mavi

        float k = 9.0;
        float w0 = exp(-dot(uv-p0, uv-p0) * k);
        float w1 = exp(-dot(uv-p1, uv-p1) * k);
        float w2 = exp(-dot(uv-p2, uv-p2) * k);
        float w3 = exp(-dot(uv-p3, uv-p3) * k);
        float w4 = exp(-dot(uv-p4, uv-p4) * k);
        float sum = w0 + w1 + w2 + w3 + w4 + 0.0001;
        return (c0*w0 + c1*w1 + c2*w2 + c3*w3 + c4*w4) / sum;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_res;
        vec3 col = mesh(uv, u_time);
        // Beyaza doğru yumuşat (pastel, metin okunaklı kalsın)
        col = mix(vec3(1.0), col, 0.72);
        gl_FragColor = vec4(col, 1.0);
      }
    `;

    function compile(type: number, src: string): WebGLShader | null {
      const s = gl!.createShader(type);
      if (!s) return null;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS)) {
        gl!.deleteShader(s);
        return null;
      }
      return s;
    }

    const vs = compile(gl.VERTEX_SHADER, vert);
    const fs = compile(gl.FRAGMENT_SHADER, frag);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    // Tam ekran iki üçgen
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");

    let width = 0;
    let height = 0;
    function resize() {
      const rect = canvas!.getBoundingClientRect();
      // Düşük çözünürlük yeterli (yumuşak gradyan) → ucuz, hızlı.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.round(rect.width * dpr * 0.6));
      height = Math.max(1, Math.round(rect.height * dpr * 0.6));
      canvas!.width = width;
      canvas!.height = height;
      gl!.viewport(0, 0, width, height);
    }
    resize();

    let raf = 0;
    let running = false;
    // Sabit tohum — Date.now yerine performans saati (deterministik değil ama yerel).
    let start = 0;
    function render(now: number) {
      if (!start) start = now;
      const t = reduced ? 6.0 : (now - start) / 1000;
      gl!.uniform2f(uRes, width, height);
      gl!.uniform1f(uTime, t);
      gl!.drawArrays(gl!.TRIANGLES, 0, 6);
      if (!reduced) raf = requestAnimationFrame(render);
    }
    function startLoop() {
      if (running || reduced) {
        if (reduced) requestAnimationFrame(render); // tek kare
        return;
      }
      running = true;
      raf = requestAnimationFrame(render);
    }
    function stopLoop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    startLoop();

    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? startLoop() : stopLoop()),
      { threshold: 0 }
    );
    io.observe(canvas);
    function onVis() {
      if (document.hidden) stopLoop();
      else startLoop();
    }
    document.addEventListener("visibilitychange", onVis);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) requestAnimationFrame(render);
    });
    ro.observe(canvas);

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
