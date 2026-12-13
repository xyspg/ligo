import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { useEffect, useMemo } from "react";

export const pi = Math.PI;
type Finish = "metal" | "paint" | "glass" | "glow" | "land";
export function kit() {
  const batches = new Map<Finish, T.BufferGeometry[]>();
  function add(
    g: T.BufferGeometry,
    color: number,
    x: number,
    y: number,
    z: number,
    finish: Finish,
  ) {
    g.translate(x, y, z);
    g.deleteAttribute("uv");
    const c = new T.Color(color);
    const data = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < data.length; i += 3) c.toArray(data, i);
    g.setAttribute("color", new T.BufferAttribute(data, 3));
    if (!batches.has(finish)) batches.set(finish, []);
    batches.get(finish)!.push(g);
  }
  function box(
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    f: Finish = "paint",
    angle = 0,
  ) {
    add(new T.BoxGeometry(w, h, d).rotateY(angle), c, x, y, z, f);
  }
  function drum(
    c: number,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    f: Finish = "metal",
    horizontal = false,
    n = 32,
  ) {
    add(
      new T.CylinderGeometry(r, r, h, n).rotateZ(horizontal ? pi / 2 : 0),
      c,
      x,
      y,
      z,
      f,
    );
  }
  function ring(
    c: number,
    x: number,
    y: number,
    z: number,
    r: number,
    t: number,
    f: Finish = "metal",
    vertical = false,
  ) {
    add(
      new T.TorusGeometry(r, t, 8, 48)
        .rotateX(vertical ? pi / 2 : 0)
        .rotateY(vertical ? 0 : pi / 2),
      c,
      x,
      y,
      z,
      f,
    );
  }
  function finish() {
    const group = new T.Group();
    for (const [kind, list] of batches) {
      const material =
        kind === "glow"
          ? new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false })
          : new T.MeshStandardMaterial({
              vertexColors: true,
              metalness: kind === "metal" ? 0.8 : 0.03,
              roughness: kind === "metal" ? 0.36 : 0.75,
              side: T.DoubleSide,
              ...(kind === "glass"
                ? {
                    transparent: true,
                    depthWrite: false,
                    opacity: 0.32,
                    roughness: 0.08,
                  }
                : {}),
            });
      const mesh = new T.Mesh(mergeGeometries(list), material);
      mesh.castShadow = kind !== "glass" && kind !== "glow" && kind !== "land";
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }
  return { add, box, drum, ring, finish };
}

export function useModel(make: () => T.Group) {
  const group = useMemo(() => make(), [make]);
  useEffect(
    () => () =>
      group.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      }),
    [group],
  );
  return group;
}
