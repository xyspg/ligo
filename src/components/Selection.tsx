import { Html } from "@react-three/drei";
import { exhibits } from "./exhibits";
import type { ReactNode } from "react";
export type Selection = {
  active: string;
  select: (id: string) => void;
  labels: boolean;
  tracing: boolean;
};
export function Pick({
  id,
  children,
  select,
  tracing,
}: Selection & { id: string; children: ReactNode }) {
  return (
    <group
      onClick={(e) => {
        if (e.delta < 5 && !tracing) {
          e.stopPropagation();
          select(id);
        }
      }}
      onPointerOver={(e) => {
        if (!tracing) {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      {children}
    </group>
  );
}
export function Pin({
  id,
  height,
  select,
  labels,
  active,
  tracing,
}: Selection & { id: string; height: number }) {
  if (!labels || tracing || !["site", "lab"].includes(active)) return null;
  return (
    <Html
      center
      position={[0, height, 0]}
      zIndexRange={[7, 6]}
      style={{ pointerEvents: "none" }}
    >
      <button className={"pin " + id} onClick={() => select(id)}>
        <i />
        {exhibits[id].label}
      </button>
    </Html>
  );
}
