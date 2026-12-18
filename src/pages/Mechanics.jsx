import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sigma,
  BookOpen,
  Box,
  Wind,
  Layers,
  Grid3X3,
  Calculator,
  Github,
  ExternalLink,
} from "lucide-react";

// 四个力学分支：建模假设、控制方程、计算方法、可运行示例、学习路径
const branches = [
  {
    icon: <Layers className="h-6 w-6 text-primary" />,
    title: "工程力学（理论力学）",
    subtitle: "刚体平衡 · 运动学 · 动力学",
    color: "border-l-blue-500",
    assumptions: [
      "研究对象为刚体（力的可传性、二力杆、三力汇交）",
      "静力学：ΣF = 0、ΣM = 0 的平衡方程",
      "运动学：速度/加速度合成定理（基点法、瞬心法）",
      "动力学：牛顿第二定律、动量定理、动量矩定理、动能定理",
    ],
    equations: [
      { name: "平衡方程", formula: "ΣF = 0, ΣM_O = 0" },
      { name: "质点运动", formula: "m·a = ΣF" },
      { name: "刚体定轴转动", formula: "J·α = ΣM_O" },
      { name: "动能定理", formula: "T₂ − T₁ = ΣW" },
    ],
    methods: [
      { name: "受力图法", desc: "画分离体受力图 → 列平衡方程 → 解未知力（静定/超静定判定）" },
      { name: "虚位移原理", desc: "理想约束下 δW = ΣF·δr = 0，求平衡位置" },
      { name: "达朗贝尔原理", desc: "引入惯性力 F* = −ma，把动力学问题转化为形式上的静力学平衡" },
      { name: "矢量力学 vs 分析力学", desc: "矢量法直观（少自由度）；拉格朗日方程适合多自由度/约束系统" },
    ],
    code: {
      lang: "Python (SymPy)",
      title: "桁架节点法平衡方程求解",
      src: `import sympy as sp

# 平面桁架节点 A：已知 P，求两杆轴力 N1, N2
N1, N2 = sp.symbols('N1 N2', real=True)
P, th = sp.symbols('P th', positive=True)  # 杆1与水平夹角

# 节点平衡：ΣFx = 0, ΣFy = 0
eq1 = sp.Eq(N1*sp.cos(th) + N2, 0)
eq2 = sp.Eq(N1*sp.sin(th) - P, 0)
sol = sp.solve([eq1, eq2], [N1, N2])
print(sol)   # {N1: P/sin(th), N2: -P/tan(th)}`,
    },
    path: ["哈工大《理论力学》", "I. H. Shames《Engineering Mechanics》", "SymPy 符号推导练习"],
  },
  {
    icon: <Wind className="h-6 w-6 text-primary" />,
    title: "流体力学",
    subtitle: "流体静力学 · 一元流 · N-S 方程 · 无量纲",
    color: "border-l-cyan-500",
    assumptions: [
      "连续介质假设（Kn < 0.01，特征尺度 ≫ 分子平均自由程）",
      "理想流体（无黏）→ 欧拉方程；黏性流体 →  Navier–Stokes 方程",
      "不可压缩：ρ = const，∇·v = 0（水、低速气流 Ma < 0.3）",
      "定常 / 非定常；层流 / 湍流（Re 判据）",
    ],
    equations: [
      { name: "连续性方程", formula: "∂ρ/∂t + ∇·(ρv) = 0" },
      { name: "N-S 方程（不可压）", formula: "ρ(∂v/∂t + v·∇v) = −∇p + μ∇²v + ρg" },
      { name: "伯努利方程（沿流线）", formula: "p + ½ρv² + ρgz = const" },
      { name: "雷诺数", formula: "Re = ρvL/μ" },
    ],
    methods: [
      { name: "控制体法（积分形式）", desc: "取控制体列质量/动量/能量守恒，求合力与流量（ Pipe、孔口、翼型）" },
      { name: "量纲分析 / π 定理", desc: "把物理量组合成无量纲数（Re、Fr、Ma、Eu），指导实验与相似" },
      { name: "边界层理论", desc: "大 Re 下黏性仅作用于薄层，外势流 + 边界层匹配，求阻力" },
      { name: "CFD 数值解", desc: "有限体积法（FVM）离散 N-S；OpenFOAM / SU2 / PyFR；湍流模型 k-ε、k-ω SST、LES" },
    ],
    code: {
      lang: "Python (NumPy)",
      title: "一维激波管（Sod）Lax–Friedrichs 格式",
      src: `import numpy as np

nx, nt, xmin, xmax = 200, 200, 0.0, 1.0
dx, dt = (xmax-xmin)/nx, 0.001
x = np.linspace(xmin, xmax, nx)
gamma = 1.4

# 初始：左高压、右低压
rho = np.where(x < 0.5, 1.0, 0.125)
u   = np.zeros(nx)
p   = np.where(x < 0.5, 1.0, 0.1)
E = p/(gamma-1) + 0.5*rho*u**2   # 总比能

for _ in range(nt):
    rho_new = np.empty_like(rho); u_new = np.empty_like(u); E_new = np.empty_like(E)
    for i in range(1, nx-1):
        # 守恒变量 U = [rho, rho*u, E]
        U = np.array([rho[i], rho[i]*u[i], E[i]])
        Fp = np.array([rho[i+1]*u[i+1], rho[i+1]*u[i+1]**2 + p[i+1],
                       (E[i+1]+p[i+1])*u[i+1]])
        Fm = np.array([rho[i-1]*u[i-1], rho[i-1]*u[i-1]**2 + p[i-1],
                       (E[i-1]+p[i-1])*u[i-1]])
        # Lax-Friedrichs
        U_new = 0.5*(np.array([rho[i+1], rho[i+1]*u[i+1], E[i+1]]) +
                     np.array([rho[i-1], rho[i-1]*u[i-1], E[i-1]])) \\
              - dt/(2*dx)*(Fp - Fm)
        rho_new[i], mu, E_new[i] = U_new
        u_new[i] = mu/rho_new[i]
    rho, u, E = rho_new, u_new, E_new
    p = (gamma-1)*(E - 0.5*rho*u**2)   # 状态方程
# 结果：激波、接触间断、膨胀波随时间演化`,
    },
    path: ["周光坰《流体力学》", "Anderson《Computational Fluid Dynamics》", "OpenFOAM 入门 tutorial"],
  },
  {
    icon: <Box className="h-6 w-6 text-primary" />,
    title: "材料力学",
    subtitle: "应力应变 · 强度 · 刚度 · 稳定性",
    color: "border-l-amber-500",
    assumptions: [
      "线弹性：σ = E·ε（胡克定律），小变形",
      "均匀、连续、各向同性（或给出各向异性本构）",
      "平面假设（梁弯曲）：横截面变形后仍为平面",
    ],
    equations: [
      { name: "正应力 / 切应力", formula: "σ = N/A,  τ = V·Q/(I·b)" },
      { name: "弯曲正应力", formula: "σ = M·y/I" },
      { name: "挠曲线", formula: "EI·d²w/dx² = M(x)" },
      { name: "扭转切应力", formula: "τ = T·ρ/Ip" },
      { name: "欧拉临界力", formula: "P_cr = π²EI/(μL)²" },
    ],
    methods: [
      { name: "截面法", desc: "用截面截开 → 由内力（N、V、M、T）与外载平衡求内力" },
      { name: "叠加法", desc: "多个载荷分别求解后叠加（线弹性小变形下有效）" },
      { name: "能量法", desc: "卡氏定理 / 单位载荷法求位移与超静定结构" },
      { name: "强度理论", desc: "第一（最大拉应力）～第四（畸变能）强度理论校核危险点" },
      { name: "稳定性", desc: "压杆稳定（欧拉公式）+ 安全系数法" },
    ],
    code: {
      lang: "Python (NumPy)",
      title: "简支梁挠度与最大应力",
      src: `import numpy as np

L, E, I, P, a = 4.0, 2.1e11, 1.3e-6, 1e4, 1.5   # 钢梁 SI
x = np.linspace(0, L, 400)

# 集中力 P 距左端 a，跨长 L，简支
b = L - a
w = np.where(x <= a,
             P*b*x/(6*E*I*L) * (L**2 - b**2 - x**2),
             P*a*(L-x)/(6*E*I*L) * (L**2 - a**2 - (L-x)**2))
Mmax = P*a*b/L                    # 最大弯矩在力作用点
h = 0.2                           # 截面高
sigma_max = Mmax*(h/2)/I
print(f"w_max = {w.max()*1000:.3f} mm,  sigma_max = {sigma_max/1e6:.1f} MPa")`,
    },
    path: ["刘鸿文《材料力学》", "Gere《Mechanics of Materials》", "FeenoX / CalculiX 小案例"],
  },
  {
    icon: <Grid3X3 className="h-6 w-6 text-primary" />,
    title: "结构力学",
    subtitle: "杆系结构 · 矩阵位移法 · 超静定分析",
    color: "border-l-emerald-500",
    assumptions: [
      "线弹性杆件（桁架只受轴力；刚架受轴力+剪力+弯矩）",
      "小变形、节点理想铰接或刚接",
      "荷载为节点荷载（非节点荷载需等效）",
    ],
    equations: [
      { name: "单元刚度方程", formula: "kᵉ·dᵉ = fᵉ" },
      { name: "整体刚度方程", formula: "K·D = F（K = Σ kᵉ 组装）" },
      { name: "超静定次数", formula: "n = 3m + r − 3j（刚架）" },
      { name: "力法方程", formula: "δ·X + Δ_P = 0" },
    ],
    methods: [
      { name: "力法", desc: "取多余未知力为基本未知量，由变形协调条件求解（适合低次超静定）" },
      { name: "位移法", desc: "以节点位移为未知量，转角位移方程组装（适合刚架）" },
      { name: "矩阵位移法（FEM 原型）", desc: "单元刚度矩阵 → 坐标变换 → 组装总刚 → 引入边界 → 回代求内力" },
      { name: "影响线", desc: "机动法 / 静力法求移动荷载下某量值的最不利位置" },
      { name: "结构动力学", desc: "质量矩阵 + 刚度矩阵 → 特征值求自振频率，振型分解 / 时程分析" },
    ],
    code: {
      lang: "Python (NumPy)",
      title: "平面桁架矩阵位移法",
      src: `import numpy as np

# 节点坐标与单元连接（2 杆桁架示例）
nodes = np.array([[0,0],[4,0],[4,3]])
elems = [[0,1],[1,2]]           # 杆件
E, A = 2.1e11, 2e-4
ndof = 2*len(nodes)
K = np.zeros((ndof, ndof))

def ke(x1,y1,x2,y2):
    L = np.hypot(x2-x1, y2-y1)
    c, s = (x2-x1)/L, (y2-y1)/L
    return E*A/L * np.array([[ c*c,  c*s, -c*c, -c*s],
                             [ c*s,  s*s, -c*s, -s*s],
                             [-c*c, -c*s,  c*c,  c*s],
                             [-c*s, -s*s,  c*s,  s*s]])

for e,(n1,n2) in enumerate(elems):
    x1,y1,x2,y2 = *nodes[n1], *nodes[n2]
    dofs = [2*n1, 2*n1+1, 2*n2, 2*n2+1]
    K[np.ix_(dofs,dofs)] += ke(x1,y1,x2,y2)

F = np.zeros(ndof); F[5] = -2e4      # 节点2竖向力
fixed = [0,1,2,3]                    # 节点0、1 固支
free = [i for i in range(ndof) if i not in fixed]
D = np.zeros(ndof)
D[free] = np.linalg.solve(K[np.ix_(free,free)], F[free])
print("节点2位移 =", D[4:6])         # 位移法结果`,
    },
    path: ["李廉锟《结构力学》", "王光远《应用结构力学》", "SeismoStruct / OpenSees 入门"],
  },
];

const tools = [
  { name: "SymPy", desc: "符号推导：平衡方程、影响线、力法系数", link: "https://www.sympy.org" },
  { name: "NumPy / SciPy", desc: "数值求解：有限差分、线性方程组、常微分方程", link: "https://numpy.org" },
  { name: "CalculiX / FeenoX", desc: "开源 FEM 求解器（Abaqus 风格输入）", link: "https://www.calculix.de" },
  { name: "OpenFOAM", desc: "开源 CFD 有限体积求解器", link: "https://www.openfoam.com" },
  { name: "FreeCAD FEM", desc: "参数化建模 + 有限元前后处理", link: "https://www.freecad.org" },
  { name: "Jupyter Notebook", desc: "交互式把公式、代码、图表写在一起", link: "https://jupyter.org" },
];

const workflow = [
  { step: "1. 物理建模", desc: "把真实问题抽象为力学模型：确定研究对象、简化假设、约束与载荷" },
  { step: "2. 数学描述", desc: "列控制方程（平衡/几何/本构/守恒），给出边界与初始条件" },
  { step: "3. 解析求解", desc: "能解析就解析（叠加法、能量法、闭式解），作为基准" },
  { step: "4. 数值求解", desc: "离散化（FDM/FVM/FEM）→ 写矩阵/迭代格式 → 编程实现" },
  { step: "5. 验证确认", desc: "与解析解/实验对比，做网格收敛性、量纲一致性、极限情形检验" },
  { step: "6. 结果解释", desc: "应力/位移/流场可视化，给出工程结论与安全判据" },
];

const Mechanics = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container">
        {/* 页头 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Sigma className="h-8 w-8 text-primary" />
            力学建模与计算
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            工程力学 · 流体力学 · 材料力学 · 结构力学——从物理模型到可运行代码的具体方法
          </p>
        </div>

        {/* 通用建模流程 */}
        <div className="mb-14">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Calculator className="h-6 w-6 text-primary" />
            通用建模与计算流程
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {workflow.map((w) => (
              <Card key={w.step} className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{w.step}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* 四个分支 */}
        <div className="space-y-8">
          {branches.map((b) => (
            <Card key={b.title} className={`border-l-4 ${b.color} border-border/50`}>
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-primary/10 shrink-0">{b.icon}</div>
                  <div>
                    <CardTitle className="text-xl">{b.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{b.subtitle}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* 基本假设 */}
                <div>
                  <h3 className="text-sm font-semibold mb-2 text-muted-foreground">基本假设</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                    {b.assumptions.map((a) => (
                      <li key={a} className="flex gap-2 text-sm">
                        <span className="text-primary mt-0.5">•</span>
                        <span className="text-muted-foreground">{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 控制方程 */}
                <div>
                  <h3 className="text-sm font-semibold mb-2 text-muted-foreground">核心方程</h3>
                  <div className="flex flex-wrap gap-2">
                    {b.equations.map((e) => (
                      <div key={e.name} className="rounded-md bg-muted px-3 py-2">
                        <div className="text-xs text-muted-foreground">{e.name}</div>
                        <div className="text-sm font-mono font-medium">{e.formula}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 计算方法 */}
                <div>
                  <h3 className="text-sm font-semibold mb-2 text-muted-foreground">建模 / 计算方法</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {b.methods.map((m) => (
                      <div key={m.name} className="rounded-md border border-border/40 p-3">
                        <div className="text-sm font-semibold mb-1">{m.name}</div>
                        <div className="text-sm text-muted-foreground leading-relaxed">{m.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 可运行代码 */}
                <div>
                  <h3 className="text-sm font-semibold mb-2 text-muted-foreground flex items-center gap-2">
                    <BookOpen className="h-4 w-4" /> 可运行示例 · {b.code.lang}
                  </h3>
                  <div className="rounded-lg overflow-hidden border border-border/50">
                    <div className="flex items-center justify-between bg-muted/60 px-4 py-2 border-b border-border/40">
                      <span className="text-xs font-medium">{b.code.title}</span>
                      <Badge variant="secondary" className="text-xs">{b.code.lang}</Badge>
                    </div>
                    <pre className="bg-zinc-950 text-zinc-100 text-xs md:text-sm p-4 overflow-x-auto leading-relaxed">
                      <code>{b.code.src}</code>
                    </pre>
                  </div>
                </div>

                {/* 学习路径 */}
                <div>
                  <h3 className="text-sm font-semibold mb-2 text-muted-foreground">学习路径</h3>
                  <div className="flex flex-wrap gap-2">
                    {b.path.map((p) => (
                      <Badge key={p} variant="outline">{p}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 工具推荐 */}
        <div className="mt-14">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Github className="h-6 w-6 text-primary" />
            计算工具
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tools.map((t) => (
              <a key={t.name} href={t.link} target="_blank" rel="noreferrer"
                 className="group rounded-lg border border-border/50 p-4 hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold">{t.name}</span>
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
              </a>
            ))}
          </div>
        </div>

        {/* 入口按钮 */}
        <div className="mt-12 flex justify-center gap-4">
          <Button asChild>
            <a href="https://jupyter.org/try-jupyter/lab/" target="_blank" rel="noreferrer">
              在 JupyterLab 里动手算
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href="https://www.sympy.org/en/index.html" target="_blank" rel="noreferrer">
              SymPy 符号计算
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Mechanics;
