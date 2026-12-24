import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { gsap } from "gsap";
import * as THREE from "three";
import { previews, desktopSlots, mobileSlots } from "../data/intro";
import { cardTexture } from "./cardTexture";

const W = 2.4, H = 1.5;                  // card size in 3D units
const STEP = Math.PI / 6;                // angle per card: six cards fill the half circle
const R = (W * 1.04) / STEP;             // radius of the arc
const HALF = Math.PI / 2;                // the arc runs from -90° to +90° and stays open
const CAM = 10;
// Arc position when the cards peel off: centres cards 2–7 on screen
const REST = 4.5 * STEP;

/** One point on the open arc. angle 0 is the middle, nearest the camera. */
function arcPose(angle: number, ribbon: { x: number; y: number; z: number; rx: number; rz: number; s: number }, i: number) {
  const tilt = new THREE.Euler(ribbon.rx, 0, ribbon.rz);
  const position = new THREE.Vector3(R * Math.sin(angle), 0.35 * Math.sin(angle * 2) + 0.07 * Math.sin(i * 2.4), R * Math.cos(angle) - R)
    .multiplyScalar(ribbon.s).applyEuler(tilt).add(new THREE.Vector3(ribbon.x, ribbon.y, ribbon.z));
  const quaternion = new THREE.Quaternion().setFromEuler(tilt)
    .multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, angle, 0.035 * Math.sin(i * 1.7))));
  return { position, quaternion };
}

export type IntroRefs = { words: RefObject<HTMLDivElement | null>; stripes: RefObject<HTMLDivElement | null> };
type Props = IntroRefs & { onDone: () => void };

function Cards({ words, stripes, onDone }: Props) {
  const { viewport, size } = useThree();
  const mobile = size.width < 768;
  const root = useRef<THREE.Group>(null!);
  const textures = useMemo(() => previews.map(cardTexture), []);
  // a flat card that can also bend: morph target 0 is the curved shape
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(W, H, 24, 1);
    const curved = (g.attributes.position as THREE.BufferAttribute).clone();
    for (let i = 0; i < curved.count; i++) {
      const a = curved.getX(i) / R;
      curved.setXYZ(i, R * Math.sin(a), curved.getY(i), R * Math.cos(a) - R);
    }
    g.morphAttributes.position = [curved];
    return g;
  }, []);
  // GSAP animates these plain objects; useFrame copies them onto the 3D cards
  const ribbon = useRef({ travel: -HALF, x: 0, y: -0.6, z: -3, rx: 0.22, rz: -0.18, s: 0.85 }).current;
  // mix: 0 = riding the arc, 1 = in its final slot
  const cards = useRef(previews.map(() => ({ mix: 0, fade: 1, x: 0, y: 0, z: 0, s: 1 }))).current;

  useEffect(() => () => { [geometry, ...textures].forEach(d => d.dispose()); }, [geometry, textures]);

  useEffect(() => {
    const vw = viewport.width, vh = viewport.height;
    // The rightmost card on the arc takes the rightmost slot, so paths don't cross
    const slots = [...(mobile ? mobileSlots : desktopSlots)].sort((a, b) => b.x - a.x);
    const first = mobile ? 3 : 2;
    const ctx = gsap.context(() => {
      const w = words.current!.children, bars = stripes.current!.children;
      const tl = gsap.timeline({ onComplete: onDone, defaults: { ease: "power3.inOut" } });

      // 0 – 1.5s: words slide in
      tl.fromTo(w[0], { xPercent: -120 }, { xPercent: 0, duration: 1.4 }, 0)
        .fromTo(w[1], { xPercent: 120 }, { xPercent: 0, duration: 1.4 }, 0)
        // 0 – 5.4s: one continuous sweep along the arc, left to right
        .to(ribbon, { travel: REST, duration: 5.4, ease: "sine.inOut" }, 0)
        // camera-like movement: the ribbon comes close, levels out, then eases back
        .to(ribbon, { y: -0.1, z: 2.4, rx: 0.08, rz: 0.1, s: 1.2, duration: 3, ease: "sine.inOut" }, 0)
        .to(ribbon, { y: 0, z: 0.4, rx: 0.16, rz: -0.05, s: 1, duration: 2.4, ease: "sine.inOut" }, 3)
        .to(w[0], { xPercent: -130, duration: 1.6 }, 4.2)
        .to(w[1], { xPercent: 130, duration: 1.6 }, 4.2);

      // 5.2 – 8.8s: cards separate from the arc one by one and settle
      cards.forEach((c, i) => {
        const slot = slots[i - first];
        if (!slot) { tl.to(c, { fade: 0, duration: 0.8 }, 5.2); return; }
        const k = (CAM - slot.z) / CAM;          // keeps on-screen size true at any depth
        Object.assign(c, { x: (slot.x * vw * k) / 2, y: (slot.y * vh * k) / 2, z: slot.z, s: (slot.w * vw * k) / W });
        const at = 5.2 + (i - first) * 0.28;
        tl.to(c, { mix: 1, duration: 2.2 }, at)
          .to(c, { y: `+=${0.08 * (i % 2 ? 1 : -1)}`, duration: 1.3, ease: "sine.inOut" }, 9.3);
      });

      // 10.6 – 12.7s: dark stripes rise from the bottom and close the scene
      [...bars].reverse().forEach((bar, i) =>
        tl.fromTo(bar, { scaleY: 0 }, { scaleY: 1.02, duration: 1.1, ease: "power4.inOut" }, 10.6 + i * 0.18));
      tl.to({}, { duration: 0.01 }, 12.7);
    });
    return () => ctx.revert();
  }, []); // plays once per page load

  useFrame(() => {
    const fit = Math.min(1, Math.max(0.65, viewport.width / 12));
    root.current.children.forEach((card, i) => {
      const c = cards[i];
      const [front, back] = card.children as THREE.Mesh[];
      // cards only exist on the half circle; they fade at its two open ends
      const angle = ribbon.travel - i * STEP;
      const onArc = THREE.MathUtils.clamp((HALF + 0.12 - Math.abs(angle)) / 0.3, 0, 1);
      const opacity = THREE.MathUtils.lerp(onArc, 1, c.mix) * c.fade;
      card.visible = opacity > 0.01;
      [front, back].forEach(m => {
        if (!m.morphTargetInfluences) m.updateMorphTargets();
        m.morphTargetInfluences![0] = 1 - c.mix;          // curved on the arc, flat at the end
        (m.material as THREE.MeshBasicMaterial).opacity = opacity;
      });
      const pose = arcPose(THREE.MathUtils.clamp(angle, -HALF - 0.12, HALF + 0.12), { ...ribbon, s: ribbon.s * fit }, i);
      card.position.copy(pose.position).lerp(new THREE.Vector3(c.x, c.y, c.z), c.mix);
      card.quaternion.copy(pose.quaternion).slerp(new THREE.Quaternion(), c.mix);
      card.scale.setScalar(THREE.MathUtils.lerp(ribbon.s * fit, c.s, c.mix));
    });
  });

  return (
    <group ref={root}>
      {textures.map((t, i) => (
        <group key={i} visible={false}>
          <mesh geometry={geometry} frustumCulled={false}><meshBasicMaterial map={t} transparent toneMapped={false} /></mesh>
          <mesh geometry={geometry} frustumCulled={false}><meshBasicMaterial color="#14294a" transparent side={THREE.BackSide} /></mesh>
        </group>
      ))}
    </group>
  );
}

export default function IntroScene(props: Props) {
  return (
    <Canvas camera={{ position: [0, 0, CAM], fov: 45 }} dpr={[1, window.innerWidth < 768 ? 1.25 : 1.75]} gl={{ alpha: true }}>
      <Cards {...props} />
    </Canvas>
  );
}