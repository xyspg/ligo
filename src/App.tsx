import { PathMap } from "./components/PathMap";
import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ArrowRight,
  ArrowLeft,
  Play,
  Pause,
  Minus,
  Plus,
  Scan,
  Tags,
  Orbit,
  Map,
  Route,
  Box,
  RotateCcw,
  X,
  Menu,
  Mouse,
  ChevronRight,
  Layers,
  Focus,
  Activity,
  CircleHelp,
} from "lucide-react";
import { LIGOScene } from "./components/LIGOScene";
import {
  events,
  exhibits,
  indexOf,
  segment,
  stops,
  tour,
} from "./components/exhibits";
import { SignalGraph } from "./components/SignalGraph";

const modes = ["站区全景", "仪器剖面", "追踪光束"];
const icons = [Map, Box, Route];
export default function App() {
  const [active, setActive] = useState("site"),
    [tracing, setTrace] = useState(false);
  const [reset, setReset] = useState(0),
    [labels, setLabels] = useState(true);
  const [playing, showPlaying] = useState(true),
    [rate, setRate] = useState(1);
  // The canvas and controls have separate React roots. Stop the clock synchronously on a seek.
  const runningRef = useRef(true);
  function setPlaying(next: boolean) {
    runningRef.current = next;
    showPlaying(next);
  }
  const [follow, setFollow] = useState(true),
    [axis, setAxis] = useState<"X" | "Y">("X");
  const [strength, setStrength] = useState(0),
    [time, setTime] = useState(0);
  const [open, setOpen] = useState(true),
    [explode, setExplode] = useState(false);
  const [drawer, setDrawer] = useState("");
  const clockRef = useRef(0),
    zoomRef = useRef(0),
    powerRef = useRef(0);
  const index = indexOf(active),
    exterior = index < 4,
    mode = tracing ? 2 : exterior ? 0 : 1;
  const exhibit = exhibits[active];
  const stage = segment(time);
  function select(id: string, trace = false) {
    setActive(id);
    setTrace(trace);
    setReset((n) => n + 1);
    setDrawer("");
    setExplode(false);
    document.body.style.cursor = "";
    if (trace) {
      setTime(0);
      clockRef.current = 0;
      setPlaying(true);
      setStrength(0.85);
      setFollow(true);
      setOpen(true);
      setRate(1);
    } else if (tracing || exterior !== indexOf(id) < 4) {
      clockRef.current = 0;
      setPlaying(true);
      setStrength(0);
      setRate(1);
    }
    if (id === "detector" && tracing) setStrength(strength);
  }
  function seek(t: number, play = false) {
    clockRef.current = t;
    setTime(t);
    setPlaying(play);
  }
  function advance(direction: number) {
    if (tracing) seek(stops[Math.max(0, Math.min(6, stage + direction))]);
    else select(tour[(index + direction + tour.length) % tour.length]);
  }
  function toggle() {
    if (tracing && time >= 30) seek(0, true);
    else setPlaying(!runningRef.current);
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (drawer) setDrawer("");
        else select(exterior ? "site" : "lab");
        return;
      }
      if (drawer || e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowRight") advance(1);
      if (e.key === "ArrowLeft") advance(-1);
      if (
        e.code === "Space" &&
        !exterior &&
        !(e.target instanceof HTMLButtonElement)
      ) {
        e.preventDefault();
        toggle();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  const mirror = active.startsWith("mirror"),
    tube = active.startsWith("tube");
  const isMain = ["site", "lab"].includes(active);
  return (
    <main className={exterior ? "outside" : "inside"}>
      <div className="viewport">
        <Canvas
          shadows
          camera={{ fov: 39, near: 0.08, far: 380 }}
          gl={{ antialias: true }}
          dpr={[1, 1.6]}
        >
          <LIGOScene
            {...{
              active,
              reset,
              axis,
              clockRef,
              zoomRef,
              runningRef,
              exterior,
              select,
              labels,
              tracing,
              rate,
              strength,
              open,
              explode,
              powerRef,
            }}
            playing={playing && !drawer}
            follow={tracing && follow}
            onTime={(t) => {
              setTime(Math.floor(t * 30) / 30);
              if (t >= 30) setPlaying(false);
            }}
          />
        </Canvas>
      </div>
      <div className="shade" />
      {tracing && <PathMap {...{ time, axis, strength, follow, seek }} />}
      <header>
        <button
          className="brand"
          onClick={() => select("site")}
          aria-label="返回首页"
        >
          <svg
            viewBox="0 0 44 44"
            width="40"
            height="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M4 8v30h30M11 8v23h23M18 8v16h16" />
            <circle fill="currentColor" cx="34" cy="8" r="3" />
          </svg>
          LIGO <span>引力波观测展</span>
        </button>
        <nav>
          {modes.map((name, i) => {
            const Icon = icons[i];
            return (
              <button
                key={name}
                aria-pressed={mode === i}
                onClick={() => select(i ? "lab" : "site", i === 2)}
              >
                <Icon />
                {name}
              </button>
            );
          })}
        </nav>
        <div className="headtools">
          <button title="操作说明" onClick={() => setDrawer("help")}>
            <CircleHelp />
          </button>
          <button onClick={() => setDrawer("list")}>
            <Menu />
            展览目录
          </button>
        </div>
      </header>
      <aside className="tools">
        <button title="放大" onClick={() => (zoomRef.current = 0.75)}>
          <Plus />
        </button>
        <button title="缩小" onClick={() => (zoomRef.current = 1.33)}>
          <Minus />
        </button>
        <button title="重置视角" onClick={() => setReset((v) => v + 1)}>
          <Scan />
        </button>
        {!tracing && isMain && (
          <button
            title="设备标记"
            aria-pressed={labels}
            onClick={() => setLabels(!labels)}
          >
            <Tags />
          </button>
        )}
        {!exterior && !tracing && (
          <button title={playing ? "暂停" : "继续"} onClick={toggle}>
            {playing ? <Pause /> : <Play />}
          </button>
        )}
      </aside>
      {!tracing && !isMain && (
        <button
          className="back"
          onClick={() => select(exterior ? "site" : "lab")}
        >
          <ArrowLeft />
          {exterior ? "站区全景" : "仪器全景"}
        </button>
      )}
      {active === "detector" && (
        <section className="meter">
          <strong>
            <Activity />
            光电读出
          </strong>
          <div className="legend">
            <span>X 臂</span>
            <span>Y 臂</span>
            <span>输出功率</span>
          </div>
          <SignalGraph clockRef={clockRef} strength={strength} />
          <label>
            引力波强度{" "}
            <input
              type="range"
              min="0"
              max="1"
              step=".01"
              value={strength}
              onChange={(e) => setStrength(+e.target.value)}
            />
            {Math.round(strength * 100)}%
          </label>
        </section>
      )}
      {!tracing ? (
        <footer>
          <section className="intro" key={active}>
            <div className="kicker">
              <i />
              {exhibit.caption}
            </div>
            <h1>{exhibit.title}</h1>
            <p>{exhibit.text}</p>
            <div className="facts">{exhibit.fact}</div>
          </section>
          <div className="actions">
            {exterior && !isMain && (
              <button
                className="glass"
                onClick={() =>
                  select(
                    index === 3
                      ? active === "yEnd"
                        ? "mirrorY"
                        : "mirror"
                      : index === 2
                        ? active === "y"
                          ? "tubeY"
                          : "tube"
                        : "lab",
                  )
                }
              >
                <Layers />
                进入剖面
              </button>
            )}
            {mirror && (
              <button className="glass" onClick={() => setExplode(!explode)}>
                <Layers />
                {explode ? "装回外壳" : "移开外壳"}
              </button>
            )}
            {tube && (
              <button className="glass" onClick={() => setOpen(!open)}>
                <Layers />
                {open ? "合上管盖" : "打开管盖"}
              </button>
            )}
            {active === "detector" && (
              <button
                className="glass"
                onClick={() => setStrength(strength ? 0 : 0.85)}
              >
                <Activity />
                {strength ? "关闭引力波" : "开启引力波"}
              </button>
            )}
            {!exterior && !mirror && !tube && active !== "detector" && (
              <button
                className="glass"
                onClick={() => {
                  select("lab", true);
                  if (active === "split") seek(3.15, true);
                }}
              >
                <Route />
                {active === "source"
                  ? "发射激光"
                  : active === "split"
                    ? "观察分束"
                    : "跟随光束"}
              </button>
            )}
            <button
              className="primary"
              onClick={() => (index === 9 ? select("lab", true) : advance(1))}
            >
              {index === 0 ? "开始导览" : index === 9 ? "光路演示" : "下一站"}
              <ArrowRight />
            </button>
          </div>
          <div className="rail">
            <b>
              {String(index + 1).padStart(2, "0")} <span>/ 10</span>
            </b>
            {tour.map((id, i) => (
              <button
                title={exhibits[id].title}
                aria-current={i === index ? "step" : undefined}
                className={i <= index ? "done" : ""}
                key={id}
                onClick={() => select(id)}
              >
                <i />
              </button>
            ))}
            <button
              className="prev"
              title="上一站"
              disabled={!index}
              onClick={() => advance(-1)}
            >
              <ArrowLeft />
            </button>
            <button title="下一站" onClick={() => advance(1)}>
              <ArrowRight />
            </button>
          </div>
        </footer>
      ) : (
        <footer className="trace">
          <section className="intro">
            <div className="kicker">
              <i />
              LIGHT PATH · {String(stage + 1).padStart(2, "0")}
            </div>
            <h1>{events[stage][0]}</h1>
            <p>
              {stage >= 5 && !strength
                ? "两束光在暗端相消，没有光到达探测器。开启引力波，比较结果。"
                : events[stage][1]}
            </p>
          </section>
          <div className="actions">
            <button
              className="glass"
              onClick={() => setStrength(strength ? 0 : 0.85)}
            >
              <Activity />
              引力波 {strength ? "开" : "关"}
            </button>
            {follow && (
              <button
                className="glass"
                onClick={() => setAxis(axis === "X" ? "Y" : "X")}
              >
                {axis} 臂
              </button>
            )}
            <button
              className="glass"
              onClick={() => {
                setFollow(!follow);
                setReset((v) => v + 1);
              }}
            >
              {follow ? <Orbit /> : <Focus />}
              {follow ? "看全景" : "跟随光束"}
            </button>
            {time >= 30 && (
              <button className="primary" onClick={() => select("detector")}>
                看读数
                <ArrowRight />
              </button>
            )}
          </div>
          <div className="timeline">
            <button title="重新播放" onClick={() => seek(0, true)}>
              <RotateCcw />
            </button>
            <button
              className="play"
              title={playing ? "暂停" : "播放"}
              onClick={toggle}
            >
              {playing ? <Pause /> : <Play />}
            </button>
            <button
              disabled={stage === 0}
              title="上一步"
              onClick={() => advance(-1)}
            >
              <ArrowLeft />
            </button>
            <button
              disabled={stage === 6}
              title="下一步"
              onClick={() => advance(1)}
            >
              <ArrowRight />
            </button>
            <input
              aria-label="光路进度"
              type="range"
              min="0"
              max="30"
              step=".01"
              value={time}
              onChange={(e) => seek(+e.target.value)}
            />
            <small>{time.toFixed(1)} / 30 s</small>
            <button
              onClick={() =>
                setRate(rate === 1 ? 0.5 : rate === 0.5 ? 0.25 : 1)
              }
            >
              {rate}×
            </button>
          </div>
        </footer>
      )}
      {drawer && (
        <div className="scrim" onClick={() => setDrawer("")}>
          <section className="drawer" onClick={(e) => e.stopPropagation()}>
            <button
              className="close"
              title="关闭"
              onClick={() => setDrawer("")}
            >
              <X />
            </button>
            <h2>{drawer === "list" ? "展览目录" : "如何参观"}</h2>
            {drawer === "list" ? (
              tour.map((id, i) => (
                <button
                  key={id}
                  className="row"
                  aria-current={i === index && !tracing}
                  onClick={() => select(id)}
                >
                  <small>{String(i + 1).padStart(2, "0")}</small>
                  {exhibits[id].title}
                  <ChevronRight />
                </button>
              ))
            ) : (
              <>
                <h3>
                  <Mouse />
                  探索模型
                </h3>
                <p>
                  拖动旋转，滚轮或双指缩放，右键拖动或双指平移。点击建筑、仪器或标记进入特写。右侧方框按钮恢复当前视角。
                </p>
                <h3>
                  <Route />
                  沿光路前进
                </h3>
                <p>
                  使用左右方向键切换展项或光路阶段。空格暂停播放。拖动时间轴观察反射，选择
                  X 或 Y 臂切换跟随路径。
                </p>
                <h3>
                  <Layers />
                  关于展览
                </h3>
                <p>
                  以汉福德观测站为原型的教学模型。建筑、地形与器件布局经过简化，省略了回收腔等光学系统。金色标记代表传播位置，橙色表示输出。光速、臂长和镜面位移非真实比例。
                </p>
                <a
                  href="https://www.ligo.caltech.edu/page/ligos-ifo"
                  target="_blank"
                  rel="noreferrer"
                >
                  LIGO 实验室 · 干涉仪原理 ↗
                </a>
              </>
            )}
            <button className="primary" onClick={() => select("lab", true)}>
              <Route />
              追踪光束
            </button>
          </section>
        </div>
      )}
    </main>
  );
}
