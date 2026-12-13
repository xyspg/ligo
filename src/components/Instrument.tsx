import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import * as T from "three";
import { kit, pi, useModel } from "./geometry";
import { Pick, Pin, type Selection } from "./Selection";

const iron = 0x2b3948,
  steel = 0x8897a5,
  silver = 0xd7e1e7,
  amber = 0xe7a752,
  coal = 0x111b27,
  jade = 0x5bdade;
function base() {
  const { box, drum, finish } = kit();
  for (let i = 0; i < 3; i++)
    drum(
      [iron, steel, coal][i],
      0,
      -1.32 + i * 0.12,
      0,
      1.47 - i * 0.07,
      0.12,
      "metal",
      false,
      48,
    );
  for (let i = 0; i < 20; i++) {
    const a = i * pi * 0.1;
    drum(
      silver,
      1.22 * Math.sin(a),
      -0.975,
      1.22 * Math.cos(a),
      0.045,
      0.075,
      "metal",
      false,
      6,
    );
  }
  for (const s of [-1, 1]) {
    box(amber, 0, -1.34, s * 1.48, 0.83, 0.04, 0.02);
    box(iron, 0, -1.54, s * 0.8, 1.85, 0.36, 0.43, "metal");
  }
  return finish();
}
function suspension() {
  const { box, drum, finish } = kit();
  for (const s of [-1, 1]) {
    for (const x of [-0.27, 0.67]) {
      box(steel, x, 1, s * 0.91, 0.13, 3.95, 0.14, "metal");
      box(amber, x, 1, s * 0.99, 0.067, 3.86, 0.024, "metal");
      for (let i = 0; i < 10; i++)
        box(iron, x, -0.76 + i * 0.39, s * 1.009, 0.042, 0.07, 0.01);
    }
    for (let i = 0; i < 4; i++)
      box(silver, 0.2, -0.73 + i * 1.13, s * 0.91, 1.12, 0.1, 0.18, "metal");
    for (const x of [0.07, 0.38]) {
      drum(silver, x, 1.46, s * 0.46, 0.012, 2.84, "metal", false, 8);
    }
  }
  for (let i = 0; i < 3; i++) {
    const y = 1.03 + i * 0.62;
    box(iron, 0.22, y, 0, 0.56, 0.31, 1.14, "metal");
    for (const s of [-1, 1]) {
      box(amber, 0.22, y + s * 0.129, 0, 0.59, 0.054, 1.18, "metal");
      box(silver, 0.22, y, s * 0.57, 0.32, 0.19, 0.11, "metal");
      for (const z of [-0.39, -0.2, 0, 0.2, 0.39])
        drum(steel, 0.22 + s * 0.281, y, z, 0.052, 0.02, "metal", true, 12);
    }
  }
  box(steel, 0.2, 2.92, 0, 1.19, 0.2, 2.13, "metal");
  for (const z of [-0.72, 0.72]) drum(amber, 0.2, 3.1, z, 0.18, 0.2, "metal");
  return finish();
}
function optic() {
  const { drum, ring, finish } = kit();
  drum(0x99dceb, 0.21, 0, 0, 0.644, 0.415, "glass", true, 64);
  drum(0x7dd4e2, 0.008, 0, 0, 0.637, 0.016, "metal", true, 64);
  ring(silver, 0, 0, 0, 0.641, 0.017);
  ring(amber, 0.41, 0, 0, 0.635, 0.019);
  drum(steel, 0.593, 0, 0, 0.58, 0.105, "metal", true, 64);
  for (let i = 0; i < 8; i++)
    drum(
      amber,
      0.644,
      0.45 * Math.cos((i * pi) / 4),
      0.45 * Math.sin((i * pi) / 4),
      0.04,
      0.09,
      "metal",
      true,
      8,
    );
  return finish();
}
function hood() {
  const { add, drum, ring, finish } = kit();
  // Rear half of the cylindrical chamber leaves the suspended optics accessible.
  add(
    new T.CylinderGeometry(1.3, 1.3, 4.55, 56, 1, true, 0, pi),
    steel,
    0,
    1.285,
    0,
    "metal",
  );
  for (const y of [-0.88, 3.46]) {
    ring(silver, 0, y, 0, 1.345, 0.072, "metal", true);
    for (let i = 0; i < 24; i++)
      drum(
        iron,
        1.345 * Math.sin((i * pi) / 12),
        y + 0.065,
        1.345 * Math.cos((i * pi) / 12),
        0.04,
        0.087,
        "metal",
        false,
        6,
      );
  }
  drum(steel, 0, 3.58, 0, 1.39, 0.16, "metal");
  drum(iron, 0, 3.68, 0, 1.14, 0.053, "metal");
  for (const s of [-1, 1])
    drum(silver, 0.38, 3.78, s * 0.64, 0.24, 0.22, "metal");
  return finish();
}
function channel() {
  const { box, ring, add, drum, finish } = kit();
  for (let i = 0; i < 6; i++) {
    const x = 2.25 + i * 1.5;
    add(
      new T.CylinderGeometry(0.605, 0.605, 1.45, 36, 1, true, pi, pi).rotateZ(
        pi / 2,
      ),
      steel,
      x,
      0,
      0,
      "metal",
    );
    box(iron, x, -1.16, 0, 0.25, 1.1, 0.51, "metal");
    box(steel, x, -1.66, 0, 0.65, 0.13, 1.32, "metal");
    for (const s of [-1, 1]) {
      ring(silver, x + s * 0.65, 0, 0, 0.621, 0.036);
      box(amber, x, -0.046, s * 0.61, 1.32, 0.035, 0.027, "metal");
      box(iron, x, -0.55, s * 0.51, 0.24, 0.49, 0.15, "metal");
    }
    ring(iron, x + 0.742, 0, 0, 0.64, 0.076);
    for (let j = 0; j < 12; j++)
      drum(
        silver,
        x + 0.66,
        0.651 * Math.sin((j * pi) / 6),
        0.651 * Math.cos((j * pi) / 6),
        0.023,
        0.068,
        "metal",
        true,
        6,
      );
  }
  for (let i = 0; i < 10; i++)
    ring(i % 2 ? steel : iron, 10.56 + i * 0.054, 0, 0, 0.6, 0.039);
  drum(jade, 2, 0, 0, 0.53, 0.105, "glass", true);
  ring(amber, 2, 0, 0, 0.546, 0.048);
  return finish();
}
function lid() {
  const { add, finish } = kit();
  for (let i = 0; i < 6; i++)
    add(
      new T.CylinderGeometry(0.606, 0.606, 1.45, 36, 1, true, 0, pi).rotateZ(
        pi / 2,
      ),
      silver,
      2.25 + i * 1.5,
      0,
      0,
      "metal",
    );
  return finish();
}
function splitter() {
  const { box, drum, ring, finish } = kit();
  drum(steel, 0, -0.88, 0, 0.98, 0.17, "metal");
  drum(iron, 0, -0.75, 0, 0.82, 0.1, "metal");
  for (const s of [-1, 1]) {
    box(amber, 0, -0.14, s * 0.762, 0.21, 1.06, 0.12, "metal");
    drum(iron, 0, 0, s * 0.75, 0.123, 0.24, "metal", true);
  }
  ring(steel, 0, 0, 0, 0.733, 0.052);
  ring(amber, -0.054, 0, 0, 0.728, 0.022);
  drum(0x50d9ef, 0, 0, 0, 0.702, 0.106, "glass", true, 64);
  return finish();
}
function machine(detector: boolean) {
  const { box, drum, ring, add, finish } = kit();
  const length = detector ? 2.66 : 4.1;
  box(iron, -0.7, -0.86, 0, length, 0.31, 2.26, "metal");
  box(steel, -0.7, -0.683, 0, length, 0.054, 2.16, "metal");
  for (let i = 0; i < length / 0.18 - 1; i++)
    for (let j = 0; j < 11; j++)
      drum(
        coal,
        i * 0.18 - 0.7 - length / 2 + 0.15,
        -0.65,
        -0.91 + j * 0.18,
        0.023,
        0.014,
        "paint",
        false,
        6,
      );
  for (const s of [-1, 1])
    for (const t of [-1, 1]) {
      drum(
        steel,
        -0.7 + s * (length * 0.5 - 0.28),
        -1.36,
        t * 0.81,
        0.149,
        0.71,
        "metal",
      );
      drum(
        iron,
        -0.7 + s * (length * 0.5 - 0.28),
        -1.64,
        t * 0.81,
        0.254,
        0.16,
        "metal",
      );
    }
  if (detector) {
    box(iron, -0.96, -0.04, 0, 1.62, 1.22, 1.65, "metal");
    for (let i = 0; i < 9; i++)
      box(steel, -1.65 + i * 0.153, 0.613, 0, 0.061, 0.12, 1.56, "metal");
    for (const z of [-0.84, 0.84]) {
      box(0x274053, -0.98, -0.04, z, 1.31, 0.8, 0.025);
      for (let i = 0; i < 5; i++)
        box(
          i === 0 ? amber : jade,
          -1.47 + i * 0.19,
          0.14,
          z * 1.025,
          0.12,
          0.065,
          0.035,
          "glow",
        );
      for (let i = 0; i < 14; i++)
        box(coal, -1.49 + i * 0.08, -0.18, z * 1.025, 0.033, 0.24, 0.035);
    }
    drum(steel, -0.094, 0, 0, 0.54, 0.18, "metal", true);
    drum(coal, 0.011, 0, 0, 0.47, 0.046, "metal", true);
    ring(amber, 0.05, 0, 0, 0.39, 0.034);
    drum(0x213d4d, 0.041, 0, 0, 0.31, 0.03, "metal", true);
  } else {
    box(0x254d59, -1.56, -0.08, 0, 1.98, 1.08, 1.41, "metal");
    box(silver, -1.56, 0.475, 0, 2.03, 0.071, 1.47, "metal");
    for (let i = 0; i < 16; i++)
      box(iron, -2.39 + i * 0.106, 0.57, 0, 0.06, 0.13, 1.19, "metal");
    for (const s of [-1, 1]) {
      box(steel, -1.58, -0.08, s * 0.72, 1.72, 0.81, 0.052, "metal");
      for (let i = 0; i < 11; i++)
        box(iron, -2.32 + i * 0.105, -0.094, s * 0.755, 0.051, 0.61, 0.024);
      box(amber, -0.98, 0.04, s * 0.758, 0.35, 0.26, 0.032);
      for (let j = 0; j < 8; j++) {
        const a = (j * pi) / 4;
        add(
          new T.BoxGeometry(0.008, 0.091, 0.006).rotateZ(a),
          coal,
          -1.04 - 0.047 * Math.sin(a),
          0.04 + 0.047 * Math.cos(a),
          s * 0.777,
          "paint",
        );
      }
      box(coal, -0.948, 0.04, s * 0.777, 0.197, 0.012, 0.006);
    }
    drum(iron, -0.32, 0, 0, 0.34, 0.51, "metal", true);
    for (let i = 0; i < 6; i++)
      ring(i % 2 ? amber : steel, -0.55 + i * 0.091, 0, 0, 0.338, 0.026);
    drum(jade, -0.057, 0, 0, 0.226, 0.064, "glow", true);
    for (const x of [0.42, 1.06]) {
      drum(steel, x, -0.474, 0, 0.047, 0.36);
      drum(iron, x, -0.61, 0, 0.162, 0.093);
      ring(amber, x, 0, 0, 0.33, 0.047);
      drum(0x92e2ed, x, 0, 0, 0.312, 0.077, "glass", true);
    }
  }
  return finish();
}
const laser = () => machine(false),
  sensor = () => machine(true);
function hall() {
  const { box, drum, finish } = kit();
  for (let i = -11; i <= 14; i++)
    for (let j = -14; j <= 10; j++) {
      if (Math.abs(i) > 4 && Math.abs(j) > 4) continue;
      box(
        (i + j) % 2 ? 0x34414e : 0x303d4a,
        i,
        -1.86,
        j,
        0.988,
        0.24,
        0.988,
        "land",
      );
    }
  for (const s of [-1, 1]) {
    box(amber, 1.5, -1.729, s * 2.18, 25, 0.01, 0.052, "land");
    box(amber, s * 2.18, -1.728, -2, 0.052, 0.01, 24, "land");
    for (let i = -9; i <= 13; i++) {
      box(steel, i, -1.72, s * 2.32, 0.052, 0.01, 0.18, "land");
      box(steel, s * 2.32, -1.72, -i, 0.18, 0.01, 0.052, "land");
    }
    for (let i = 0; i < 6; i++) {
      for (const j of [0, 0.15]) {
        drum(
          j ? iron : steel,
          6.35,
          -1.53,
          s * (1 + j),
          0.061,
          10,
          "metal",
          true,
          8,
        );
        box(
          j ? iron : steel,
          s * (1 + j),
          -1.53,
          -6.35,
          0.115,
          0.115,
          10,
          "metal",
        );
      }
      box(steel, 2 + i * 1.6, -1.55, s * 1.084, 0.063, 0.24, 0.41, "metal");
      box(steel, s * 1.084, -1.55, -2 - i * 1.6, 0.41, 0.24, 0.063, "metal");
    }
  }
  return finish();
}
function Model({ make }: { make: () => T.Group }) {
  return <primitive object={useModel(make)} />;
}
function Slide({
  distance,
  children,
}: {
  distance: [number, number, number];
  children: ReactNode;
}) {
  const group = useRef<T.Group>(null!);
  useFrame((_, dt) => {
    const p = group.current.position;
    p.x = T.MathUtils.damp(p.x, distance[0], 6, dt);
    p.y = T.MathUtils.damp(p.y, distance[1], 6, dt);
    p.z = T.MathUtils.damp(p.z, distance[2], 6, dt);
  });
  return <group ref={group}>{children}</group>;
}
export type InstrumentProps = Selection & {
  open: boolean;
  explode: boolean;
  motion: React.RefObject<number>;
};
function Arm({ y, settings }: { y: boolean; settings: InstrumentProps }) {
  const mirror = useRef<T.Group>(null!);
  const id = y ? "mirrorY" : "mirror",
    pipe = y ? "tubeY" : "tube";
  const apart = settings.explode && settings.active === id;
  useFrame(() => {
    mirror.current.position.x = 12 + settings.motion.current * (y ? -1 : 1);
  });
  return (
    <group rotation={[0, y ? pi / 2 : 0, 0]}>
      <Pick {...settings} id={pipe}>
        <Model make={channel} />
        {!settings.open && <Model make={lid} />}
      </Pick>
      <group position={[6, 0, 0]}>
        <Pin {...settings} id={pipe} height={0.7} />
      </group>
      <group position={[12, 0, 0]}>
        <Pick {...settings} id={id}>
          <Model make={base} />
          <Slide distance={[apart ? 1.72 : 0, apart ? 0.25 : 0, 0]}>
            <Model make={hood} />
          </Slide>
          <Model make={suspension} />
        </Pick>
        <Pin {...settings} id={id} height={3.82} />
      </group>
      <group ref={mirror} position={[12, 0, 0]}>
        <Pick {...settings} id={id}>
          <Model make={optic} />
        </Pick>
      </group>
    </group>
  );
}
export function Instrument(props: InstrumentProps) {
  return (
    <>
      <Model make={hall} />
      <Arm y={false} settings={props} />
      <Arm y settings={props} />
      <Pick {...props} id="split">
        <Model make={base} />
        <group rotation={[0, -pi / 4, 0]}>
          <Model make={splitter} />
        </group>
      </Pick>
      <Pin {...props} id="split" height={0.88} />
      <group position={[-7, 0, 0]}>
        <Pick {...props} id="source">
          <Model make={laser} />
        </Pick>
        <Pin {...props} id="source" height={0.84} />
      </group>
      <group position={[0, 0, 7]} rotation={[0, pi / 2, 0]}>
        <Pick {...props} id="detector">
          <Model make={sensor} />
        </Pick>
        <Pin {...props} id="detector" height={0.84} />
      </group>
    </>
  );
}
