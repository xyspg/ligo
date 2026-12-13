import { useMemo } from "react";
import * as T from "three";
import { kit, pi, useModel } from "./geometry";
import { Pin, Pick, type Selection } from "./Selection";

const chalk = 0xe6dfcc,
  roof = 0xe9e6da,
  blue = 0x206278,
  windowBlue = 0x203a46,
  concrete = 0xa9a394,
  tar = 0x494a49;
function station(kind: "central" | "mid" | "end") {
  const { box, drum, finish } = kit();
  function building(
    x: number,
    z: number,
    w: number,
    d: number,
    h: number,
    office = false,
  ) {
    box(chalk, x, h / 2, z, w, h, d);
    box(blue, x, h - 0.125, z, w + 0.04, 0.19, d + 0.04);
    box(roof, x, h + 0.04, z, w + 0.13, 0.1, d + 0.13);
    box(concrete, x, 0.095, z, w + 0.04, 0.19, d + 0.04);
    for (let i = 0; i < w; i += 0.22)
      box(0xc7c7bd, x - w / 2 + i, h + 0.1, z, 0.018, 0.025, d + 0.08);
    for (let i = 0; i < w - 0.3; i += 0.46) {
      const a = x - w / 2 + i + 0.21;
      box(
        office ? windowBlue : 0xbbbdb3,
        a,
        h * (office ? 0.58 : 0.48),
        z + d / 2 + 0.012,
        office ? 0.388 : 0.033,
        h * (office ? 0.38 : 0.77),
        0.032,
      );
    }
    for (let i = 0; i < d - 0.24; i += 0.42)
      box(
        office ? windowBlue : 0xb2b4ac,
        x - w / 2 - 0.018,
        h * 0.5,
        z - d / 2 + i + 0.19,
        0.04,
        h * (office ? 0.38 : 0.79),
        office ? 0.34 : 0.034,
      );
    if (!office) {
      box(0x4b565e, x, 0.41, z + d / 2 + 0.027, 0.7, 0.82, 0.06);
      for (let i = 0; i < 7; i++)
        box(0x939e9c, x, 0.09 + i * 0.1, z + d / 2 + 0.064, 0.61, 0.09, 0.025);
      box(blue, x, 0.89, z + d / 2 + 0.1, 0.95, 0.07, 0.24);
    }
    for (let i = 0; i < Math.floor(w / 1.3); i++) {
      const a = x - w / 2 + 0.56 + i * 1.3;
      box(0x969e9b, a, h + 0.2, z, 0.56, 0.25, 0.53);
      drum(0x343a40, a, h + 0.333, z, 0.185, 0.015, "paint", false, 12);
    }
  }
  if (kind === "central") {
    box(concrete, -1, 0.01, 1, 11, 0.05, 10, "land");
    building(0, 0, 4.4, 4.1, 2.16);
    building(3.06, 0, 2, 2.75, 1.39);
    building(0, -3, 2.68, 2.2, 1.42);
    building(-3.45, 0.3, 2.45, 2.61, 1.22);
    building(-1.82, 2.86, 5.7, 1.62, 1.05, true);
    building(-4, 4.33, 1.36, 1.55, 0.92, true);
    building(3.07, 3.65, 2.25, 1.53, 0.91);
    box(tar, -1, 0.064, 5, 4.45, 0.032, 1.55, "land");
    for (let i = 0; i < 13; i++) {
      const x = -3.1 + i * 0.339;
      box(roof, x, 0.083, 5, 0.014, 0.01, 1.4, "land");
      if (i % 4 !== 1) {
        box(
          [0xc45034, 0x28506a, 0xf0f0e6, 0x263337, 0xbac4c2][i % 5],
          x + 0.17,
          0.18,
          4.69,
          0.25,
          0.17,
          0.48,
        );
        box(windowBlue, x + 0.17, 0.295, 4.69, 0.22, 0.085, 0.28);
      }
    }
    for (let i = 0; i < 3; i++) {
      drum(0xbfc9c4, -5.51, 0.56, -1 + i * 1.02, 0.38, 1.12, "paint");
      drum(0x596266, -5.51, 1.13, -1 + i * 1.02, 0.32, 0.05, "paint");
    }
    for (const x of [-5, 1.8, 4]) {
      drum(0x4b5150, x, 0.81, 5.55, 0.028, 1.62, "paint", false, 8);
      box(0xe1d7b5, x, 1.62, 5.55, 0.31, 0.06, 0.13);
    }
    box(blue, -2.26, 1.07, 3.85, 1.55, 0.09, 0.65);
    for (const x of [-2.9, -1.6]) box(chalk, x, 0.55, 4.06, 0.06, 1.1, 0.06);
  } else {
    const end = kind === "end";
    box(concrete, 0, 0.01, 0, end ? 5.3 : 3.5, 0.06, end ? 5.2 : 3.4, "land");
    building(0, 0, end ? 3.1 : 1.84, end ? 3.2 : 1.94, end ? 1.69 : 1.06);
    if (end) building(0.72, 1.86, 1.53, 0.77, 0.81, true);
  }
  return finish();
}
const central = () => station("central"),
  end = () => station("end"),
  mid = () => station("mid");
function enclosure() {
  const { add, box, finish } = kit();
  box(0xbbaa8a, 16, 0.002, 0, 34, 0.018, 3.65, "land");
  box(tar, 16, 0.024, 1.21, 34, 0.02, 0.86, "land");
  box(concrete, 16, 0.024, 0, 33, 0.05, 1.01);
  for (let i = 0; i < 63; i++) {
    const x = i * 0.5 + 0.25;
    add(
      new T.CylinderGeometry(0.42, 0.42, 0.495, 12, 1, true, 0, pi).rotateZ(
        pi / 2,
      ),
      i % 5 ? 0xdcd8c8 : 0xccc8b9,
      x,
      0.08,
      0,
      "paint",
    );
    box(0xeee5cb, x, 0.04, 1.54, 0.28, 0.012, 0.022, "land");
  }
  return finish();
}
function roads() {
  const { box, finish } = kit();
  for (const [x, z, w, d] of [
    [-5.95, 2, 0.98, 9.8],
    [-2, 6.48, 9, 0.96],
    [1.2, 3.09, 0.96, 6.2],
    [-2.5, 34, 1.26, 55],
    [-2.5, 70, 1.26, 20],
  ]) {
    box(0xb7a180, x, -0.009, z, w + 0.33, 0.035, d + 0.33, "land");
    box(tar, x, 0.025, z, w, 0.022, d, "land");
  }
  for (let i = 0; i < 70; i++)
    box(0xeacb8d, -2.5, 0.041, 7 + i * 0.81, 0.032, 0.009, 0.47, "land");
  return finish();
}
function random(seed: number) {
  const x = Math.sin(seed * 126.53 + 8.4) * 43758.54;
  return x - Math.floor(x);
}
function noise(x: number, z: number) {
  const a = Math.floor(x),
    b = Math.floor(z),
    f = x - a,
    g = z - b;
  const u = f * f * (3 - 2 * f),
    v = g * g * (3 - 2 * g),
    k = a + 3019 * b;
  return (
    (1 - v) * ((1 - u) * random(k) + u * random(k + 1)) +
    v * ((1 - u) * random(k + 3019) + u * random(k + 3020))
  );
}
function height(x: number, z: number) {
  const d = Math.hypot(x - 6, z + 6);
  const flat = Math.min(
    Math.max(Math.abs(x) - 7, Math.abs(z) - 7),
    Math.abs(x + 2.5) - 1,
    Math.abs(z) - 2.9,
    Math.abs(x) - 2.9,
  );
  const slope = T.MathUtils.smoothstep(flat, 0, 8);
  return (
    -0.035 +
    slope * (noise(x * 0.18, z * 0.18) * 0.68 - 0.3 + noise(x, z) * 0.115) +
    T.MathUtils.smoothstep(d, 32, 54) *
      (5 + 14 * noise(x * 0.056, z * 0.056) + noise(x * 0.28, z * 0.28) * 2)
  );
}
function terrain() {
  const group = new T.Group();
  const geo = new T.PlaneGeometry(230, 230, 200, 200).rotateX(-pi / 2);
  const pos = geo.attributes.position,
    colors = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      z = pos.getZ(i);
    const h = height(x, z);
    pos.setY(i, h);
    const t =
      noise(x * 0.09, z * 0.09) * 0.55 +
      noise(x * 0.54, z * 0.54) * 0.33 +
      random(i) * 0.16;
    const c = new T.Color(0x776947)
      .lerp(new T.Color(0xe4c692), t)
      .lerp(new T.Color(0x69544b), Math.min(1, Math.max(0, h / 10)));
    colors.push(c.r, c.g, c.b);
  }
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const ground = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 1 }),
  );
  ground.receiveShadow = true;
  group.add(ground);
  const rocks = new T.InstancedMesh(
    new T.IcosahedronGeometry(1),
    new T.MeshStandardMaterial({ flatShading: true }),
    8500,
  );
  const dummy = new T.Object3D();
  let count = 0;
  for (let i = 0; i < 8500; i++) {
    const x = random(i * 5) * 100 - 41,
      z = random(i * 5 + 1) * 100 - 59;
    if (
      (Math.abs(x) < 7 && Math.abs(z) < 7.3) ||
      (z > 0 && Math.abs(x + 2.5) < 1.05) ||
      (x > 0 && x < 35 && Math.abs(z) < (x > 29 ? 3 : 1.86)) ||
      (z < 0 && z > -35 && Math.abs(x) < (z < -29 ? 3 : 1.86))
    )
      continue;
    const r =
      (0.04 + random(i * 5 + 2) ** 3 * 0.28) *
      (0.5 + noise(x * 0.35, z * 0.35));
    dummy.position.set(x, height(x, z), z);
    dummy.rotation.y = i;
    dummy.scale.set(r, r * 0.76, r * 0.88);
    dummy.updateMatrix();
    rocks.setMatrixAt(count, dummy.matrix);
    rocks.setColorAt(
      count++,
      new T.Color([0x68623c, 0x545936, 0x968451, 0x8d9060, 0x9d855e][i % 5]),
    );
  }
  rocks.count = count;
  rocks.castShadow = true;
  rocks.receiveShadow = true;
  group.add(rocks);
  return group;
}
function Arm({ axis, selection }: { axis: "x" | "y"; selection: Selection }) {
  const pipe = useModel(enclosure),
    middle = useModel(mid),
    terminal = useModel(end);
  return (
    <group rotation={[0, axis === "x" ? 0 : pi / 2, 0]}>
      <Pick id={axis} {...selection}>
        <primitive object={pipe} />
      </Pick>
      <group position={[16, 0, 0]}>
        <Pick id={axis} {...selection}>
          <primitive object={middle} />
        </Pick>
        <Pin id={axis} height={1.3} {...selection} />
      </group>
      <group position={[32, 0, 0]}>
        <Pick id={axis + "End"} {...selection}>
          <primitive object={terminal} />
        </Pick>
        <Pin id={axis + "End"} height={1.92} {...selection} />
      </group>
    </group>
  );
}
export function Site(selection: Selection) {
  const land = useModel(terrain),
    center = useModel(central),
    drive = useModel(roads);
  const sky = useMemo(() => new T.Color(0xf4d7ad), []);
  return (
    <>
      <color attach="background" args={[sky]} />
      <fog attach="fog" args={[0xf5dabc, 37, 98]} />
      <hemisphereLight args={[0xfff8ec, 0xa69285, 1.52]} />
      <directionalLight
        color="#ffe3bc"
        position={[-24, 24, -34]}
        intensity={3.05}
        castShadow
        shadow-mapSize={[1536, 1536]}
        shadow-autoUpdate={false}
        shadow-needsUpdate
        shadow-camera-left={-43}
        shadow-camera-right={43}
        shadow-camera-top={43}
        shadow-camera-bottom={-43}
        shadow-camera-far={115}
        shadow-bias={-0.00025}
        shadow-normalBias={0.015}
      />
      <primitive object={land} />
      <primitive object={drive} />
      <Pick id="corner" {...selection}>
        <primitive object={center} />
      </Pick>
      <Pin id="corner" height={2.45} {...selection} />
      <Arm axis="x" selection={selection} />
      <Arm axis="y" selection={selection} />
    </>
  );
}
