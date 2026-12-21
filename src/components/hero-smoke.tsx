"use client";

import { useEffect, useRef } from "react";

const VERTEX = `attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;

// Two thin ribbons of smoke, bent by slow noise that grows with height.
const FRAGMENT = `precision highp float;
varying vec2 uv;uniform float time;uniform float aspect;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float ribbon(vec2 q,float seed,float t){
  float y=q.y;
  float rise=y*2.1-t*.16;
  float drift=(noise(vec2(seed,rise))-.5)*.62*pow(y,1.25)+(noise(vec2(seed+9.,rise*2.3))-.5)*.2*y;
  float x=q.x-drift;
  float width=.009+.17*pow(y,1.5);
  float curl=(fbm(vec2(x*3.4+seed,y*2.6-t*.13))-.47)*.55*y;
  float body=exp(-pow((x+curl)/width,2.));
  float n=fbm(vec2((x+curl*1.6)*7./(.35+y)+seed,y*1.9-t*.15));
  float strands=pow(1.-abs(2.*n-.95),5.);
  return body*mix(.55,strands*1.15,smoothstep(0.,.35,y));
}
void main(){
  vec2 q=vec2((uv.x-.5)*aspect,uv.y);
  float d=ribbon(q,2.7,time)*.8+ribbon(q+vec2(.012,0.),11.3,time*.86+40.)*.6;
  d*=smoothstep(0.,.03,uv.y)*pow(1.-uv.y,1.15);
  d*=smoothstep(0.,.18,uv.x)*smoothstep(1.,.82,uv.x);
  float a=clamp(d*.62,0.,.6);
  gl_FragColor=vec4(mix(vec3(.93,.80,.65),vec3(.86,.83,.79),uv.y)*a,a);
}`;

/** Time shown when the visitor prefers reduced motion: one still frame. */
const STILL_FRAME = 21;

export function HeroSmoke() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { alpha: true, antialias: false });
    if (!canvas || !gl) return;

    const program = gl.createProgram();
    const shaders = (
      [
        [gl.VERTEX_SHADER, VERTEX],
        [gl.FRAGMENT_SHADER, FRAGMENT],
      ] as const
    ).map(([type, source]) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      return shader;
    });
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const time = gl.getUniformLocation(program, "time");
    const aspect = gl.getUniformLocation(program, "aspect");

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = true;
    let elapsed = STILL_FRAME;
    let last = 0;

    const draw = () => {
      gl.uniform1f(time, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const tick = (now: number) => {
      elapsed += Math.min((now - last) / 1000, 0.05);
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (motion.matches) {
        elapsed = STILL_FRAME;
        draw();
      } else if (visible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    // Smoke is soft, so a reduced resolution looks the same and costs less.
    const resize = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      const scale = Math.min(1, 640 / Math.max(w, h));
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(aspect, w / h);
      draw();
    });
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    resize.observe(canvas);
    inView.observe(canvas);
    motion.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      inView.disconnect();
      motion.removeEventListener("change", update);
      shaders.forEach((shader) => gl.deleteShader(shader));
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="hero-smoke pointer-events-none" />;
}
