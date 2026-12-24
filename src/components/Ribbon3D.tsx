import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useMemo, useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { projects } from "../data/projects";

/* The signature element: a curved strip of interface screens wrapped in a light trail. */

/** Draws one simple UI screen onto a canvas, to use as a 3D texture. */
function makeTexture(i: number) {
  const c = document.createElement("canvas");
  c.width = 384; c.height = 256;
  const g = c.getContext("2d")!;
  const p = projects[i % projects.length];
  const rr = (x: number, y: number, w: number, h: number, f: string) => { g.fillStyle = f; g.beginPath(); g.roundRect(x, y, w, h, 10); g.fill(); };
  rr(0, 0, 384, 256, i % 3 === 1 ? "#B5C9FF" : "#0d1c33");
  const ink = i % 3 === 1 ? "#08111f" : "#F1F5FC";
  ["#ff5f57", "#febc2e", "#28c840"].forEach((f, k) => rr(16 + k * 20, 14, 11, 11, f));
  g.fillStyle = ink; g.font = "800 30px Manrope, sans-serif";
  g.fillText(p.title.split(" ")[0], 18, 68);
  g.font = "500 13px Inter, sans-serif"; g.fillText(p.category.toUpperCase(), 18, 90);
  if (i % 2) for (let k = 0; k < 7; k++) rr(20 + k * 50, 230 - (30 + ((k * 37 + i * 23) % 90)), 34, 30 + ((k * 37 + i * 23) % 90), k % 3 ? "#2864D9" : p.accent);
  else { rr(18, 110, 200, 128, "#2864D9"); rr(232, 110, 134, 60, p.accent); rr(232, 178, 134, 60, "#17325a"); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

function Strip({ count, still }: { count: number; still: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const textures = useMemo(() => Array.from({ length: count }, (_, i) => makeTexture(i)), [count]);
  const backs = useMemo(() => textures.map(t => { const b = t.clone(); b.wrapS = THREE.RepeatWrapping; b.repeat.x = -1; return b; }), [textures]);
  useEffect(() => () => [...textures, ...backs].forEach(t => t.dispose()), [textures, backs]);
  const step = (Math.PI * 2) / count, R = 4.2;
  useFrame((s, dt) => {
    if (still) return;
    const scroll = window.scrollY / window.innerHeight;
    group.current.rotation.y += dt * 0.12;
    group.current.children.forEach(m => (m.position.y = Math.sin(m.userData.a + s.clock.elapsedTime * 0.6) * 0.18));
    group.current.parent!.rotation.z = -0.16 + scroll * 0.35 + s.pointer.x * 0.04;
    group.current.parent!.rotation.x = 0.1 - s.pointer.y * 0.08 + scroll * 0.3;
  });
  return (
    <group rotation={[0.1, 0, -0.16]}>
      <group ref={group}>
        {textures.map((t, i) => (
          <group key={i} userData={{ a: i * step * 2 }}>
            {[THREE.FrontSide, THREE.BackSide].map(side => (
              <mesh key={side}>
                <cylinderGeometry args={[R, R, 1.45, 20, 1, true, i * step, step * 0.9]} />
                <meshBasicMaterial map={side === THREE.FrontSide ? t : backs[i]} color={side === THREE.FrontSide ? "#fff" : "#56678a"} side={side} toneMapped={false} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
}

function Trail({ offset, color }: { offset: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  const geo = useMemo(() => {
    const pts = Array.from({ length: 60 }, (_, i) => {
      const a = (i / 60) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * 4.6, Math.sin(a * 3 + offset) * 0.7, Math.sin(a) * 4.6);
    });
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 240, 0.018, 8, true);
  }, [offset]);
  useFrame((_, dt) => { ref.current.rotation.y -= dt * 0.2; });
  return <mesh ref={ref} geometry={geo} rotation={[0.1, 0, -0.16]}><meshBasicMaterial color={color} transparent opacity={0.85} /></mesh>;
}

export default function Ribbon3D({ mobile, still }: { mobile: boolean; still: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // Stop rendering when scrolled out of view.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(host.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={host} className="absolute inset-0" aria-hidden>
      <Canvas camera={{ position: [0, 0, mobile ? 14 : 10], fov: 45 }} dpr={[1, mobile ? 1.25 : 1.75]}
        frameloop={!visible ? "never" : still ? "demand" : "always"}
        eventSource={document.getElementById("root")!} eventPrefix="client">
        <group position={[0, mobile ? -3 : -2.5, 0]}>
          <Strip count={mobile ? 10 : 13} still={still} />
          {!still && <><Trail offset={0} color="#65A5FF" />{!mobile && <Trail offset={2.4} color="#2864D9" />}</>}
          {!mobile && !still && <Float speed={2} floatIntensity={2}>
            <mesh position={[5.6, 4, -2]}><icosahedronGeometry args={[0.8, 0]} /><meshBasicMaterial color="#65A5FF" wireframe transparent opacity={0.5} /></mesh>
          </Float>}
        </group>
        <Sparkles count={mobile ? 30 : 90} scale={[18, 10, 6]} size={2} speed={still ? 0 : 0.3} color="#B5C9FF" />
      </Canvas>
    </div>
  );
}
