type V = [number, number, number];
export type Exhibit = {
  title: string;
  label: string;
  caption: string;
  text: string;
  fact: string;
  target: V;
  offset: V;
};
export const tour = [
  "site",
  "corner",
  "x",
  "xEnd",
  "lab",
  "source",
  "split",
  "tube",
  "mirror",
  "detector",
];
const arm = (x: boolean): Exhibit => ({
  title: "穿过真空管廊",
  label: (x ? "X" : "Y") + " 臂 · 4 km",
  caption: "BEAM TUBE",
  text: "沿着检修道路看向远方。浅色拱顶保护着内部的不锈钢真空管，中段站将长臂分为两段。抽走空气，能减少气体分子对激光传播的干扰。",
  fact: "单臂长度  4 km",
  target: x ? [16, 0, 0] : [0, 0, -16],
  offset: x ? [-10, 5, 6] : [-6, 5, 10],
});
const terminal = (x: boolean): Exhibit => ({
  title: "四公里外的端站",
  label: (x ? "X" : "Y") + " 端站",
  caption: "END STATION",
  text: "长臂在这座独立的建筑中结束。里面的端镜悬在真空室内，把激光送回中央站方向。试着转到建筑背面，观察管廊如何接入。",
  fact: "终点设备  端测试质量",
  target: x ? [32, 0.65, 0] : [0, 0.65, -32],
  offset: x ? [-7, 4, 6] : [-6, 4, 7],
});
const mass = (x: boolean): Exhibit => ({
  title: "悬挂的镜子",
  label: (x ? "X" : "Y") + " 端镜",
  caption: "TEST MASS",
  text: "金属框架里的四级摆将镜子与地面振动隔离。光在端镜和半透的输入镜之间多次往返，放大微小光程差的影响。试试拆开外壳，观察悬吊结构。",
  fact: "单块测试质量  40 kg",
  target: x ? [12, 0.83, 0] : [0, 0.83, -12],
  offset: x ? [-7, 2.8, 6.4] : [-6.4, 2.8, 7],
});
export const exhibits: Record<string, Exhibit> = {
  site: {
    title: "汉福德观测站",
    label: "全景",
    caption: "HANFORD  /  WASHINGTON",
    text: "两条垂直相交的长臂，组成一台测量时空变化的仪器。从地面建筑出发，跟随一束光走完整个探测过程。",
    fact: "站区示意 · 距离已压缩",
    target: [5, 0.3, -5],
    offset: [-31, 22, 30],
  },
  corner: {
    title: "走进中央站",
    label: "中央站",
    caption: "CORNER STATION",
    text: "两条长臂在主实验大厅汇合。这里安放着激光器、分束镜和读出设备。沿屋顶两侧的低矮建筑望去，就能找到两条真空管廊的入口。",
    fact: "两臂夹角  90°",
    target: [-0.85, 1, 0.7],
    offset: [-11, 8, 13],
  },
  x: arm(true),
  y: arm(false),
  xEnd: terminal(true),
  yEnd: terminal(false),
  lab: {
    title: "干涉仪剖面",
    label: "光学全景",
    caption: "INTERFEROMETER",
    text: "屋顶和部分真空室外壳已移开。沿青色光路寻找光源、分束镜和两端的悬镜。点击设备进入特写，或切换到光路追踪。",
    fact: "光路示意 · 尺寸与时间已缩放",
    target: [0.5, -0.45, -0.5],
    offset: [-22, 17, 20],
  },
  source: {
    title: "从一束光开始",
    label: "激光光源",
    caption: "LASER SOURCE",
    text: "激光从光学平台发出，穿过整形透镜和孔径，向中央分束镜传播。真实的红外光肉眼不可见，展览用青色标示它的路径。",
    fact: "光源  近红外激光",
    target: [-7.8, 0.1, 0],
    offset: [3.4, 2.4, 5.3],
  },
  split: {
    title: "一道光，两个方向",
    label: "分束镜",
    caption: "BEAM SPLITTER",
    text: "倾斜的半透镜让一部分光直行，另一部分反射转过直角。两束光来自同一光源，返回时可以通过干涉比较它们走过的光程。",
    fact: "理想分光比  50 : 50",
    target: [0, 0.16, 0],
    offset: [-1.2, 3.9, 5.7],
  },
  tube: {
    title: "在两面镜子之间",
    label: "X 臂光腔",
    caption: "FABRY–PÉROT CAVITY",
    text: "靠近中央站的输入镜让部分光进入腔内。来自远端的光又被它反射回去，形成多次往返。真实仪器中约有 300 次反射，追踪演示只画两轮往返。",
    fact: "操作  开合真空管",
    target: [5, 0.05, 0],
    offset: [-5, 3, 6],
  },
  tubeY: {
    title: "另一条光腔",
    label: "Y 臂光腔",
    caption: "FABRY–PÉROT CAVITY",
    text: "这条臂与另一条垂直。两束光沿各自的光腔往返，最后回到同一块分束镜。沿管口转动视角，可以看到光束穿过输入镜。",
    fact: "操作  开合真空管",
    target: [0, 0.05, -5],
    offset: [-6, 3, 5],
  },
  mirror: mass(true),
  mirrorY: mass(false),
  detector: {
    title: "让光变成信号",
    label: "光电探测器",
    caption: "PHOTODETECTOR",
    text: "在理想暗端，两束返回光相消。打开引力波，让两臂交替伸缩，观察橙色输出光和光电功率的变化。位移与信号均为放大示意。",
    fact: "读出  相对光功率",
    target: [0, 0.16, 6.2],
    offset: [-5, 3, -3.6],
  },
};
export function indexOf(id: string) {
  return tour.indexOf(
    (
      { y: "x", yEnd: "xEnd", tubeY: "tube", mirrorY: "mirror" } as Record<
        string,
        string
      >
    )[id] ?? id,
  );
}
export const stops = [0, 4, 10, 15, 20, 26, 30];
export const events = [
  ["激光发射", "光从激光器出发，经过透镜，到达分束镜。"],
  ["分成两束", "一束直行，另一束转向。两束光穿过输入镜，沿双臂前进。"],
  ["端镜反射", "光抵达端镜，沿原路折返。此时仍被限制在光腔内。"],
  ["输入镜反射", "输入镜把一部分光反射回腔内，再次送往远端。"],
  ["回到分束镜", "第二次折返后，追踪穿过输入镜的那部分光。"],
  ["干涉与读出", "两束光在分束镜重新汇合。观察相位差如何影响输出。"],
  ["旅程结束", "尝试改变引力波强度，或拖动时间轴重看任何一次反射。"],
];
export function segment(t: number) {
  return stops.filter((v) => t >= v).length - 1;
}
export function pulse(t: number) {
  const i = segment(t),
    d = [-7, 0, 12, 2, 12, 0, 7];
  return i === 6
    ? 7
    : d[i] + ((d[i + 1] - d[i]) * (t - stops[i])) / (stops[i + 1] - stops[i]);
}

// Ideal dark port, with the phase excursion exaggerated to 1.4 radians.
// Normalize average optical power to the maximum at full modulation.
export function displacement(time: number, strength: number) {
  return strength * Math.sin(2 * time);
}
export function relativePower(shift: number) {
  return (Math.sin(0.7 * shift) / Math.sin(0.7)) ** 2;
}
