import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle, Vec3 } from 'ogl';

interface LiquidChromeProps {
    baseColor?: [number, number, number];
    speed?: number;
    amplitude?: number;
    interactive?: boolean;
    className?: string;
}

const vertexShader = /* glsl */ `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position, 0, 1);
}
`;

const fragmentShader = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec3 uBaseColor;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uAmplitude;
varying vec2 vUv;

vec3 mod289(vec3 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0))
        + i.y + vec4(0.0, i1.y, i2.y, 1.0))
        + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

void main() {
    vec2 uv = vUv;
    vec2 mouse = uMouse * 0.5 + 0.5;

    float n1 = snoise(vec3(uv * 3.0, uTime * 0.3));
    float n2 = snoise(vec3(uv * 5.0 + 1.5, uTime * 0.2));
    float n3 = snoise(vec3(uv * 2.0 - 0.5, uTime * 0.4));

    float mouseDist = length(uv - mouse);
    float mouseInfluence = smoothstep(0.4, 0.0, mouseDist) * uAmplitude;

    float wave = n1 * 0.5 + n2 * 0.3 + n3 * 0.2 + mouseInfluence;

    vec3 color1 = uBaseColor;
    vec3 color2 = uBaseColor + vec3(0.15, 0.1, 0.25);
    vec3 color3 = uBaseColor + vec3(0.05, 0.2, 0.15);

    vec3 col = mix(color1, color2, wave * 0.5 + 0.5);
    col = mix(col, color3, n2 * 0.3 + 0.15);

    // Metallic sheen
    float sheen = pow(max(0.0, wave), 3.0) * 0.4;
    col += vec3(sheen);

    gl_FragColor = vec4(col, 1.0);
}
`;

export default function LiquidChrome({
    baseColor = [0.05, 0.05, 0.1],
    speed = 0.8,
    amplitude = 0.4,
    interactive = true,
    className = '',
}: LiquidChromeProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const mouseRef = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const renderer = new Renderer({ alpha: false, antialias: false });
        const gl = renderer.gl;
        gl.clearColor(baseColor[0], baseColor[1], baseColor[2], 1);
        container.appendChild(gl.canvas);

        const geometry = new Triangle(gl);
        const program = new Program(gl, {
            vertex: vertexShader,
            fragment: fragmentShader,
            uniforms: {
                uTime:       { value: 0 },
                uBaseColor:  { value: new Vec3(...baseColor) },
                uResolution: { value: new (class extends Float32Array { constructor() { super([container.clientWidth, container.clientHeight]); } })() },
                uMouse:      { value: new (class extends Float32Array { constructor() { super([0, 0]); } })() },
                uAmplitude:  { value: amplitude },
            },
        });

        const mesh = new Mesh(gl, { geometry, program });

        let animId: number;
        let startTime = performance.now();

        const resize = () => {
            renderer.setSize(container.clientWidth, container.clientHeight);
            program.uniforms.uResolution.value = new Float32Array([container.clientWidth, container.clientHeight]);
        };

        const onMouseMove = (e: MouseEvent) => {
            if (!interactive) return;
            const rect = container.getBoundingClientRect();
            mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouseRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        };

        const render = () => {
            animId = requestAnimationFrame(render);
            const elapsed = (performance.now() - startTime) / 1000;
            program.uniforms.uTime.value = elapsed * speed;
            program.uniforms.uMouse.value = new Float32Array([mouseRef.current.x, mouseRef.current.y]);
            renderer.render({ scene: mesh });
        };

        resize();
        render();

        const ro = new ResizeObserver(resize);
        ro.observe(container);

        if (interactive) {
            container.addEventListener('mousemove', onMouseMove);
        }

        return () => {
            cancelAnimationFrame(animId);
            ro.disconnect();
            container.removeEventListener('mousemove', onMouseMove);
            if (gl.canvas.parentNode === container) {
                container.removeChild(gl.canvas);
            }
            gl.getExtension('WEBGL_lose_context')?.loseContext();
        };
    }, [baseColor, speed, amplitude, interactive]);

    return (
        <div
            ref={containerRef}
            className={`w-full h-full ${className}`}
            style={{ overflow: 'hidden' }}
        />
    );
}
