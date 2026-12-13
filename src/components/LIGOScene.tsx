import { useLayoutEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import * as T from "three";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Camera, type Rig } from "./Camera";
import { Site } from "./Site";
import { Instrument, type InstrumentProps } from "./Instrument";
import { pulse, displacement, relativePower } from "./exhibits";
import { pi } from "./geometry";

interface Props extends Rig, Omit<InstrumentProps, "motion"> {
  exterior: boolean;
  playing: boolean;
  rate: number;
  strength: number;
  powerRef: React.RefObject<number>;
  runningRef: React.RefObject<boolean>;
  onTime: (t: number) => void;
}
function Environment() {
  const get = useThree((s) => s.get);
  useLayoutEffect(() => {
    const { scene, gl } = get();
    const room = new RoomEnvironment(),
      pmrem = new T.PMREMGenerator(gl);
    const env = pmrem.fromScene(room);
    scene.environment = env.texture;
    room.dispose();
    pmrem.dispose();
    return () => {
      scene.environment = null;
      env.dispose();
    };
  }, [get]);
  return (
    <>
      <color attach="background" args={["#07111b"]} />
      <fog attach="fog" args={["#07111b", 34, 64]} />
      <directionalLight
        position={[-7, 12, 6]}
        intensity={1.12}
        castShadow
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.00025}
        shadow-normalBias={0.02}
      />
      <directionalLight
        position={[8, 5, -5]}
        intensity={0.48}
        color="#95ccff"
      />
      <EffectComposer multisampling={2}>
        <Bloom
          mipmapBlur
          radius={0.61}
          intensity={0.55}
          luminanceThreshold={1.65}
        />
      </EffectComposer>
    </>
  );
}
type BeamProps = Pick<Props, "clockRef" | "powerRef" | "tracing"> & {
  motion: React.RefObject<number>;
  side: "laser" | "x" | "y" | "out";
};
function Beam({ clockRef, powerRef, tracing, motion, side }: BeamProps) {
  const line = useRef<T.Group>(null!),
    marker = useRef<T.Group>(null!),
    dots = useRef<T.Group>(null!);
  const output = side === "out",
    source = side === "laser",
    arm = !output && !source;
  const len = arm ? 12 : 7;
  const angle = source ? pi : output ? -pi / 2 : side === "y" ? pi / 2 : 0;
  useFrame(() => {
    const t = clockRef.current;
    const length = arm ? 12 + motion.current * (side === "x" ? 1 : -1) : 7;
    const progress = tracing ? (source ? Math.max(0, -pulse(t)) : pulse(t)) : 0;
    const live = source ? t < 4 : output ? t >= 26 : t >= 4 && t < 26;
    const visible = tracing
      ? source
        ? Math.min(t / 4, 1)
        : arm
          ? T.MathUtils.clamp((t - 4) / 6, 0, 1)
          : T.MathUtils.clamp((t - 26) / 4, 0, 1)
      : 1;
    const scale = output ? Math.sqrt(powerRef.current) : 1;
    line.current.visible = visible > 0 && scale > 0.015;
    line.current.position.x = source ? 7 * (1 - visible) : 0;
    line.current.scale.set((length / len) * visible, scale, scale);
    marker.current.visible = tracing && live && scale > 0.015;
    marker.current.position.x =
      arm && t >= 10 && t <= 20
        ? 2 + ((progress - 2) * (length - 2)) / 10
        : (progress * length) / len;
    const inbound = source || (arm && ((t >= 10 && t < 15) || t >= 20));
    marker.current.rotation.y = inbound ? pi : 0;
    dots.current.visible = !tracing && scale > 0.015;
    if (!tracing)
      dots.current.children.forEach((dot, i) => {
        const d = (t * 3.1 + i * 2.36) % (arm ? length * 2 : length);
        dot.position.x = source ? length - d : d > length ? 2 * length - d : d;
        dot.scale.y = dot.scale.z = 0.047 * scale;
      });
  });
  return (
    <group rotation={[0, angle, 0]}>
      <group ref={line}>
        {[0.022, 0.066, 0.144].map((r, i) => (
          <mesh key={r} position={[len / 2, 0, 0]} rotation={[0, 0, pi / 2]}>
            <cylinderGeometry args={[r, r, len, 12]} />
            <meshBasicMaterial
              transparent
              depthWrite={false}
              blending={T.AdditiveBlending}
              toneMapped={false}
              color={output ? [5, 1.38, 0.12] : [0.12, 3.4, 4.5]}
              opacity={[1, 0.07, 0.015][i]}
            />
          </mesh>
        ))}
      </group>
      <group ref={marker}>
        <mesh>
          <sphereGeometry args={[0.123, 24, 16]} />
          <meshBasicMaterial toneMapped={false} color={[5, 2.8, 0.45]} />
        </mesh>
        <mesh position={[-0.33, 0, 0]} rotation={[0, 0, pi / 2]}>
          <coneGeometry args={[0.103, 0.66, 16]} />
          <meshBasicMaterial toneMapped={false} color={[4, 1.1, 0.02]} />
        </mesh>
        <mesh rotation={[0, pi / 2, 0]}>
          <torusGeometry args={[0.29, 0.014, 8, 36]} />
          <meshBasicMaterial color="#ffbe58" toneMapped={false} />
        </mesh>
        <pointLight color="#ffad44" intensity={2.25} distance={1.85} />
      </group>
      <group ref={dots}>
        {Array.from({ length: arm ? 10 : 3 }, (_, i) => (
          <mesh key={i} scale={[0.136, 0.047, 0.047]}>
            <sphereGeometry args={[1, 10, 6]} />
            <meshBasicMaterial color={[3, 5, 5]} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
function Laboratory(props: Props) {
  const motion = useRef(0),
    lamp = useRef<T.PointLight>(null!);
  const { clockRef, playing, tracing, strength, powerRef, onTime, rate } =
    props;
  useFrame((_, dt) => {
    if (playing && props.runningRef.current) {
      clockRef.current += Math.min(0.32, dt) * rate;
      if (tracing) {
        clockRef.current = Math.min(clockRef.current, 30);
        onTime(clockRef.current);
      }
    }
    const t = clockRef.current;
    const shift = displacement(t, strength);
    motion.current = 0.16 * shift;
    powerRef.current = relativePower(shift);
    lamp.current.intensity = !tracing || t >= 26 ? powerRef.current * 3 : 0;
  }, -2);
  return (
    <>
      <Environment />
      <Instrument {...props} motion={motion} />
      {(["laser", "x", "y", "out"] as const).map((side) => (
        <Beam key={side} {...props} side={side} motion={motion} />
      ))}
      <pointLight
        ref={lamp}
        position={[0, 0.16, 6.61]}
        distance={2.6}
        color="#ff7227"
      />
      <pointLight
        position={[0, 0.38, 0]}
        intensity={0.42}
        color="#54e0ff"
        distance={2.4}
      />
    </>
  );
}
export function LIGOScene(props: Props) {
  return (
    <>
      <Camera {...props} />
      {props.exterior ? <Site {...props} /> : <Laboratory {...props} />}
    </>
  );
}
