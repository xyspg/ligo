import { useRef, useLayoutEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import * as T from "three";
import { exhibits, pulse, indexOf } from "./exhibits";

export interface Rig {
  active: string;
  reset: number;
  follow: boolean;
  axis: "X" | "Y";
  clockRef: React.RefObject<number>;
  zoomRef: React.RefObject<number>;
}
export function Camera({
  active,
  reset,
  follow,
  axis,
  clockRef,
  zoomRef,
}: Rig) {
  const { get, size } = useThree();
  const control = useRef<OrbitControls>(null!);
  const target = useRef(new T.Vector3()),
    offset = useRef(new T.Vector3());
  const flight = useRef(false),
    last = useRef("");
  useLayoutEffect(() => {
    const { camera, gl } = get();
    const c = new OrbitControls(camera, gl.domElement);
    c.enableDamping = true;
    c.dampingFactor = 0.14;
    c.minPolarAngle = 0.11;
    c.maxPolarAngle = 1.49;
    c.zoomSpeed = 0.8;
    c.minDistance = 1.25;
    c.maxDistance = 118;
    c.addEventListener("start", () => {
      flight.current = false;
    });
    control.current = c;
    return () => c.dispose();
  }, [get]);
  useLayoutEffect(() => {
    const c = control.current;
    const e = exhibits[active];
    const ratio = size.width / size.height;
    const wide = active === "site" || active === "lab";
    const fit = wide && !follow ? (active === "site" ? 1.57 : 1.28) : 0.9;
    const camera = c.object as T.PerspectiveCamera;
    camera.zoom = Math.min(1, ratio / fit);
    camera.updateProjectionMatrix();
    target.current.fromArray(e.target);
    offset.current.fromArray(e.offset);
    if (follow) {
      offset.current.set(-3, 3.35, 5.2);
      target.current.set(-7, 0.12, 0);
    }
    if (!last.current || indexOf(last.current) < 4 !== indexOf(active) < 4) {
      c.target.copy(target.current);
      c.object.position.copy(c.target).add(offset.current);
    }
    last.current = active;
    c.maxDistance = indexOf(active) >= 4 ? 40 : 68;
    flight.current = true;
    c.update();
  }, [active, size, reset, follow, axis]);
  const v = useRef(new T.Vector3());
  useFrame((_, delta) => {
    const c = control.current;
    const amount = 1 - Math.exp(-Math.min(0.25, delta) * (follow ? 8 : 5.6));
    if (follow) {
      const t = clockRef.current,
        d = pulse(t);
      target.current.set(
        t < 4 ? d : t >= 26 || axis === "Y" ? 0 : d,
        0.12,
        t < 4 ? 0 : t >= 26 ? d : axis === "Y" ? -d : 0,
      );
    }
    if (zoomRef.current) {
      const dist = T.MathUtils.clamp(
        c.getDistance() * zoomRef.current,
        c.minDistance,
        c.maxDistance,
      );
      c.object.position.sub(c.target).setLength(dist).add(c.target);
      zoomRef.current = 0;
      flight.current = false;
    }
    if (flight.current || follow) {
      const shift = v.current
        .subVectors(target.current, c.target)
        .multiplyScalar(amount);
      c.target.add(shift);
      c.object.position.add(shift);
      if (flight.current) {
        const goal = v.current.copy(c.target).add(offset.current);
        c.object.position.lerp(goal, amount);
        if (
          c.object.position.distanceTo(goal) < 0.005 &&
          c.target.distanceTo(target.current) < 0.005
        )
          flight.current = false;
      }
    }
    c.update();
  }, -1);
  return null;
}
