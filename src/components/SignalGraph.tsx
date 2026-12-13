import { displacement, relativePower } from "./exhibits";
import { useEffect, useRef } from "react";
export function SignalGraph({
  clockRef,
  strength,
}: {
  clockRef: React.RefObject<number>;
  strength: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null!);
  useEffect(() => {
    const ctx = ref.current.getContext("2d")!;
    let frame = 0;
    function draw() {
      ctx.clearRect(0, 0, 500, 120);
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.strokeStyle = ["#67dfec", "#b5b3ff", "#ffad5e"][i];
        ctx.lineWidth = 2.6;
        for (let x = 0; x <= 500; x++) {
          const t = clockRef.current + (x - 500) / 100;
          const shift = displacement(t, strength);
          const a = Math.sin(6 * t),
            b = -Math.sin(6 * t + 1.4 * shift);
          const y =
            i === 0
              ? 31 - a * 25
              : i === 1
                ? 31 - b * 25
                : 114 - 45 * relativePower(shift);
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      frame = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(frame);
  }, [clockRef, strength]);
  return <canvas className="signal" width="500" height="120" ref={ref} />;
}
