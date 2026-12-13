import { pulse, segment, stops } from "./exhibits";
interface Props {
  time: number;
  axis: "X" | "Y";
  strength: number;
  follow: boolean;
  seek: (t: number) => void;
}
export function PathMap({ time, axis, strength, follow, seek }: Props) {
  const d = pulse(time);
  const out = time >= 26,
    source = time < 4;
  const stage = segment(time);
  const offset = d * 5.4;
  return (
    <section className="pathmap">
      <svg
        viewBox="0 0 145 130"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path stroke="#64737e" d="M10 80H122M50 120V15" />
        <path
          stroke="#75ecef"
          d={
            source
              ? "M10 80H" + (50 + offset)
              : "M10 80H50v-" +
                Math.min(65, (time - 4) * 10.8) +
                "M50 80h" +
                Math.min(65, (time - 4) * 10.8)
          }
        />
        {out && strength > 0 && (
          <path stroke="#ffac58" d={"M50 80v" + offset} />
        )}
        <path
          stroke="white"
          strokeWidth="4"
          d="M10 74v12M44 15h12M115 74v12M44 120h12"
        />
        <path stroke="white" d="M44 86l12-12M61 75v10M45 69h10" />
        <g fill="#f5f8fc" fontSize="12">
          <text x="125" y="84">
            X
          </text>
          <text x="46" y="10">
            Y
          </text>
        </g>
        <g fill="#ffb14f" stroke="#ffecc4">
          {!out && (
            <circle
              cx={50 + offset}
              cy="80"
              r={!source && follow && axis === "Y" ? 2.3 : 4}
            />
          )}
          {!source && !out && (
            <circle
              cx="50"
              cy={80 - offset}
              r={follow && axis === "X" ? 2.3 : 4}
            />
          )}
          {out && strength > 0 && <circle cx="50" cy={80 + offset} r="4" />}
        </g>
      </svg>
      <div>
        {["发射", "分束", "端镜", "输入镜", "返回", "读出"].map((label, i) => (
          <button
            key={label}
            aria-current={Math.min(5, stage) === i}
            onClick={() => seek(stops[i])}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
