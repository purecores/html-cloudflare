---
template: doc
theme: paper
title: 第 1 卷 · 数学与电磁场基础
subtitle: 电机知识库 · 扩展版
file: 01-math-em
outline: right
source: 电机知识库 · 第 1 卷
---

[← 返回总览](index.html)　前置：无，可从本卷开始

本卷备齐电机分析要用的数学与场论工具，覆盖量纲、场论、傅里叶、相量与拉氏变换。读完应能独立推出气隙磁密、坡印廷功率流与一阶 RL 响应。本卷只给工具，不给电机结论。磁路计算交给第 2 卷，坐标变换交给第 3 卷。

```callout info 本卷前置
- 微积分：偏导、全微分、多元积分。
- 线性代数：矩阵乘法、逆矩阵、特征值。
- 复数：欧拉公式、极坐标运算。
- 大学物理：库仑定律、法拉第定律。
- 电路：基尔霍夫定律、一阶暂态。

配套卷：[第 2 卷 · 磁路、磁材料与能量法](02-magnetic-circuit.html)、[第 3 卷 · 三相系统、坐标变换与标幺值](03-three-phase.html)、[第 10 卷 · 控制理论前置与数字控制](10-control-theory.html)。
```

**本卷代号**

| 代号 | 节 | 代号 | 节 |
| --- | --- | --- | --- |
| 1-A | 单位制与量纲 | 1-B | 矢量分析 |
| 1-C | 麦克斯韦方程组 | 1-D | 磁矢量位与磁标量位 |
| 1-E | 电磁场能量与坡印廷矢量 | 1-F | 正交函数与傅里叶级数 |
| 1-G | 三相正弦量与相量 | 1-H | 复数与旋转矢量 |
| 1-I | 拉普拉斯变换与传递函数 | 1-J | 数值方法与有限元 |
| 1-K | 坐标系与变换 | 1-L | 量纲示例与常见错误 |
| 1-M | 自检 |  |  |

小节号形如 `1-A.1`，算例号形如 `1-A-例1`。跨卷引用写「第 9 卷 9-F 节」，卷内引用写「本卷 1-F 节」。全库代号见[代号总表](codes.html)。

**本卷符号**

| 符号 | 含义 | 单位 |
| --- | --- | --- |
| $u,i,e$ | 瞬时电压、电流、反电势 | V, A, V |
| $U,I,E$ | 有效值或直流值 | V, A, V |
| $f$ | 电频率 | Hz |
| $\omega_e,\omega_r$ | 电角速度、机械角速度 | rad/s |
| $\theta_e,\theta_r$ | 电角度、机械角度 | rad |
| $\psi,\lambda$ | 磁链 | Wb |
| $B,H$ | 磁密、磁场强度 | T, A/m |
| $\mu_0,\mu_r$ | 真空、相对磁导率 | H/m |
| $T$ | 转矩 | N·m |
| $P$ | 轴功率 | W |
| $L$ | 磁通穿透的特征尺寸 | H 或 m |
| $J$ | 转动惯量或电流密度 | kg·m² 或 A/mm² |

字母在全库另有含义时，以[符号总表](symbols.html)为准。本卷内的定义优先于全库约定。

## 1-A 单位制与量纲

电机同时涉及电、磁、力、热四个域。电压与磁通用不同单位，转矩与能量量纲相同。单位写错，结果常差 10³ 倍。本卷从单位开始，因为后面每条公式都要靠量纲自检。

### 1-A.1 SI 基本单位与导出单位

国际单位制有七个基本单位。电机工程直接用到四个：米、千克、秒、安培。开尔文用于温度与损耗，摩尔与坎德拉几乎不出现。

| 基本量 | 单位 | 符号 | 电机中的用途 |
| --- | --- | --- | --- |
| 长度 | 米 | m | 气隙、叠长、直径 |
| 质量 | 千克 | kg | 惯量、材料用量 |
| 时间 | 秒 | s | 频率、时间常数 |
| 电流 | 安培 | A | 电流、磁动势 |
| 温度 | 开尔文 | K | 温升、绝缘 |
| 物质量 | 摩尔 | mol | 材料化学 |
| 光强 | 坎德拉 | cd | 与本库无关 |

导出单位由基本单位组合。下表给出电机最常用的几个。

| 导出量 | 单位 | 基本单位表示 | 备注 |
| --- | --- | --- | --- |
| 力 | N | $\mathrm{kg\cdot m/s^2}$ | 电磁力 |
| 能量 | J | $\mathrm{N\cdot m}$ | 与转矩同量纲 |
| 功率 | W | $\mathrm{J/s}$ | 机械与电磁 |
| 磁通 | Wb | $\mathrm{V\cdot s}$ | 等于 $\mathrm{T\cdot m^2}$ |
| 磁密 | T | $\mathrm{Wb/m^2}$ | 又称磁感应强度 |
| 磁场强度 | A/m | $\mathrm{A/m}$ | 与 $B$ 差一个 $\mu$ |
| 电感 | H | $\mathrm{Wb/A}$ | 等于 $\mathrm{V\cdot s/A}$ |
| 磁导率 | H/m | $\mathrm{Wb/(A\cdot m)}$ | $\mu_0$ 的单位 |

表里最后两行最能说明问题。$\mu_0$ 的单位写成 $\mathrm{H/m}$ 或 $\mathrm{Wb/(A\cdot m)}$ 都对。两者相等，因为 $1\ \mathrm{H}=1\ \mathrm{Wb/A}$。

### 1-A.2 量纲分析与 9550 系数

工程手册写 $T=9550P/n$。这个 9550 不是实验常数，它是单位换算的产物。

从功率定义出发。轴功率等于转矩乘角速度。

$$
P=T\omega=T\cdot\frac{2\pi n}{60}
\tag{1}
$$

解出转矩。

$$
T=\frac{60P}{2\pi n}=\frac{9.5493P}{n}
\tag{2}
$$

式 (2) 中 $P$ 用 W，$T$ 得 N·m。工程上 $P$ 用 kW，于是系数乘 1000，得 9549.3。手册取整为 9550。

**符号解释**：

- $T$ 是转矩，单位 N·m。
- $P$ 是轴功率，单位 W；工程式里用 kW。
- $n$ 是转速，单位 r/min。
- $\omega=2\pi n/60$ 是机械角速度，单位 rad/s。
- 9.5493 的量纲是 $\mathrm{W\cdot min/(N\cdot m\cdot r)}$，数值上等于 $60/(2\pi)$。

**适用条件**：稳态、单轴、无齿轮比。带减速器时先折算到电机轴。

**常见误用**：把 $P$ 以 kW 代入式 (2) 却仍用 9.55，结果小 1000 倍。反过来把 W 代入 9550 式，结果大 1000 倍。

量纲自检可以做一遍。$[T]=\mathrm{N\cdot m}=\mathrm{kg\cdot m^2/s^2}$。$[P/n]=\mathrm{kg\cdot m^2/s^3}/(1/\mathrm{s})=\mathrm{kg\cdot m^2/s^2}$。两边一致。

### 1-A.3 工程单位与换算表

下表是电机计算中高频出现的换算。建议背下前四行。

| 换算 | 关系 | 常见坑 |
| --- | --- | --- |
| 转速 | $1\ \mathrm{r/min}=0.10472\ \mathrm{rad/s}$ | 直接乘 60 |
| 转速 | $1\ \mathrm{rad/s}=9.5493\ \mathrm{r/min}$ | 与上一行混用 |
| 转矩 | $1\ \mathrm{kgf\cdot m}=9.80665\ \mathrm{N\cdot m}$ | 取 10 |
| 功率 | $1\ \mathrm{hp}=745.7\ \mathrm{W}$ | 用 735 |
| 磁密 | $1\ \mathrm{T}=10^4\ \mathrm{Gs}$ | 差 10⁴ |
| 磁通 | $1\ \mathrm{Wb}=10^8\ \mathrm{Mx}$ | 差 10⁸ |
| 磁场强度 | $1\ \mathrm{Oe}=79.577\ \mathrm{A/m}$ | 与 A/m 混用 |
| 能量 | $1\ \mathrm{kWh}=3.6\times10^6\ \mathrm{J}$ | 漏乘 3.6 |
| 角度 | $1\ \mathrm{rad}=57.2958^\circ$ | 用 60 |
| 长度 | $1\ \mathrm{in}=25.4\ \mathrm{mm}$ | 用 25 |

磁密与磁通都用高斯制的旧单位。这是历史遗留的换算负担。旧图纸标 12000 Gs，就是 1.2 T。磁场强度的 Oe 与 A/m 差约 80 倍，因为高斯制把真空磁导率取为 1。

### 1-A-例1 铭牌转矩与功率复核

一台异步机铭牌写 $P_N=11\ \mathrm{kW}$，$n_N=1460\ \mathrm{r/min}$。求额定转矩。

$$
T_N=9550\times\frac{11}{1460}=71.95\ \mathrm{N\cdot m}
$$

复核功率。先算角速度。

$$
\omega_N=\frac{2\pi\times1460}{60}=152.89\ \mathrm{rad/s}
$$

再乘转矩。

$$
P=T_N\omega_N=71.95\times152.89=11000\ \mathrm{W}
$$

结果回到 11 kW，说明换算链闭合。注意这里用 $n_N$ 而不是同步转速 1500 r/min。转矩对应轴上的实际转速。

气隙计算的单位坑更隐蔽。气隙 $\delta=0.5\ \mathrm{mm}$ 代入磁阻公式时必须写 $5\times10^{-4}\ \mathrm{m}$。写成 0.5 会让磁阻小 500 倍，磁通大 500 倍。

## 1-B 矢量分析

电场与磁场是矢量场。散度描述源的强弱，旋度描述环流的强弱。电机里的磁通连续与感应电动势，分别对应这两个算子。

### 1-B.1 梯度、散度与旋度

标量场的梯度指向增长最快的方向。

$$
\nabla u=\frac{\partial u}{\partial x}\mathbf{e}_x+\frac{\partial u}{\partial y}\mathbf{e}_y+\frac{\partial u}{\partial z}\mathbf{e}_z
\tag{3}
$$

矢量场的散度是通量密度。

$$
\nabla\cdot\mathbf{F}=\frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}+\frac{\partial F_z}{\partial z}
\tag{4}
$$

矢量场的旋度是环量密度。

$$
\nabla\times\mathbf{F}=
\begin{vmatrix}
\mathbf{e}_x & \mathbf{e}_y & \mathbf{e}_z \\
\dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\
F_x & F_y & F_z
\end{vmatrix}
\tag{5}
$$

三个算子的物理读法：

- 梯度：标量往哪边走涨得最快。
- 散度：这点是源还是汇。
- 旋度：这点附近是否在打转。

磁场无源，所以 $\nabla\cdot\mathbf{B}=0$。磁场有旋，因为电流是旋涡源。静电场无旋，所以 $\nabla\times\mathbf{E}=0$；但时变磁场下电场有旋，这就是变压器原理。

### 1-B.2 拉普拉斯算子与恒等式

拉普拉斯算子是梯度的散度。

$$
\nabla^2u=\nabla\cdot\nabla u=\frac{\partial^2u}{\partial x^2}+\frac{\partial^2u}{\partial y^2}+\frac{\partial^2u}{\partial z^2}
\tag{6}
$$

两个恒等式在磁场推导中反复使用。

$$
\nabla\cdot(\nabla\times\mathbf{A})=0,\qquad \nabla\times(\nabla u)=\mathbf{0}
\tag{7}
$$

第一条说明：任何旋度场自动无散。所以令 $\mathbf{B}=\nabla\times\mathbf{A}$ 一定满足磁通连续。第二条说明：任何梯度场自动无旋。

第三条恒等式把二阶算子拆开。

$$
\nabla\times(\nabla\times\mathbf{A})=\nabla(\nabla\cdot\mathbf{A})-\nabla^2\mathbf{A}
\tag{8}
$$

本卷 1-D 节推导泊松方程就靠它。

### 1-B.3 高斯定理与斯托克斯定理

高斯定理把体积分换成面积分。

$$
\iiint_V\nabla\cdot\mathbf{F}\,dV=\oiint_S\mathbf{F}\cdot d\mathbf{S}
\tag{9}
$$

斯托克斯定理把面积分换成线积分。

$$
\iint_S(\nabla\times\mathbf{F})\cdot d\mathbf{S}=\oint_{\partial S}\mathbf{F}\cdot d\mathbf{l}
\tag{10}
$$

这两个定理是麦克斯韦方程积分形式与微分形式的桥梁。式 (9) 用于磁通连续：$\oiint\mathbf{B}\cdot d\mathbf{S}=0$。式 (10) 用于安培环路：$\oint\mathbf{H}\cdot d\mathbf{l}=\iint\mathbf{J}\cdot d\mathbf{S}$。

### 1-B.4 亥姆霍兹分解

任何足够光滑的矢量场可以拆成两部分。

$$
\mathbf{F}=-\nabla\phi+\nabla\times\mathbf{A}
\tag{11}
$$

第一项无旋，第二项无散。电磁场正好按这个方式拆分：电场部分来自标量位，磁场部分来自矢量位。

**工程含义**：求解磁场时只需解一个矢量位 $\mathbf{A}$。不必同时解三个分量，因为 $\nabla\cdot\mathbf{B}=0$ 已经消掉一个自由度。

### 1-B.5 一个可手算的例子

设二维磁场 $\mathbf{B}=(-B_0y,\ B_0x,\ 0)$，$B_0=0.5\ \mathrm{T/m}$。验证它满足磁通连续。

$$
\nabla\cdot\mathbf{B}=\frac{\partial(-B_0y)}{\partial x}+\frac{\partial(B_0x)}{\partial y}=0+0=0
$$

再算旋度。

$$
\nabla\times\mathbf{B}=\left(0,\ 0,\ \frac{\partial(B_0x)}{\partial x}-\frac{\partial(-B_0y)}{\partial y}\right)=(0,0,2B_0)
$$

旋度是 $1.0\ \mathrm{T/m}$ 的均匀轴向场。按安培定律，这对应均匀电流密度 $J_z=2B_0/\mu_0=7.96\times10^5\ \mathrm{A/m^2}$。这个场在电机里不会出现，但它是检验差分格式的好例子。

## 1-C 麦克斯韦方程组

四个方程描述全部经典电磁现象。电机是它们的低频应用特例。

### 1-C.1 微分形式

$$
\nabla\times\mathbf{H}=\mathbf{J}+\frac{\partial\mathbf{D}}{\partial t}
\tag{12}
$$

$$
\nabla\times\mathbf{E}=-\frac{\partial\mathbf{B}}{\partial t}
\tag{13}
$$

$$
\nabla\cdot\mathbf{B}=0
\tag{14}
$$

$$
\nabla\cdot\mathbf{D}=\rho
\tag{15}
$$

式 (12) 是全电流定律，式 (13) 是法拉第定律，式 (14) 是磁通连续，式 (15) 是高斯定律。

### 1-C.2 积分形式

$$
\oint_{\partial S}\mathbf{H}\cdot d\mathbf{l}=\iint_S\mathbf{J}\cdot d\mathbf{S}+\frac{d}{dt}\iint_S\mathbf{D}\cdot d\mathbf{S}
\tag{16}
$$

$$
\oint_{\partial S}\mathbf{E}\cdot d\mathbf{l}=-\frac{d}{dt}\iint_S\mathbf{B}\cdot d\mathbf{S}
\tag{17}
$$

$$
\oiint_S\mathbf{B}\cdot d\mathbf{S}=0
\tag{18}
$$

$$
\oiint_S\mathbf{D}\cdot d\mathbf{S}=q
\tag{19}
$$

电机设计手算只用式 (16) 与式 (17)。式 (16) 退化成功率因数固定的磁动势平衡。式 (17) 退化成 $e=-d\lambda/dt$。

### 1-C.3 本构关系

三个本构关系把场量连起来。

$$
\mathbf{D}=\varepsilon\mathbf{E},\qquad \mathbf{B}=\mu\mathbf{H},\qquad \mathbf{J}=\sigma\mathbf{E}
\tag{20}
$$

$\varepsilon$ 是介电常数，$\mu$ 是磁导率，$\sigma$ 是电导率。真空中 $\mu_0=4\pi\times10^{-7}\ \mathrm{H/m}$，$\varepsilon_0=8.854\times10^{-12}\ \mathrm{F/m}$。

| 材料 | $\sigma$ 量级 (S/m) | $\mu_r$ 量级 | $\varepsilon_r$ 量级 |
| --- | --- | --- | --- |
| 铜 | $5.8\times10^7$ | 1 | 1 |
| 铝 | $3.5\times10^7$ | 1 | 1 |
| 电工钢 | $2\times10^6$ | 1000–5000 | 1 |
| 空气 | $10^{-15}$ | 1 | 1 |
| 绝缘漆 | $10^{-12}$ | 1 | 3–4 |

表内数值是量级，不是标准值。硅钢的 $\mu_r$ 随磁密剧烈变化，饱和后跌到几十。

### 1-C.4 准静态近似与 MQS

电机里的场是准静态的。判据是位移电流相对传导电流可忽略。

$$
\frac{\omega\varepsilon}{\sigma}\ll1
\tag{21}
$$

铜在 50 Hz 时，比值约 $5\times10^{-17}$。差 16 个数量级，位移电流毫无影响。

铁芯里还有第二个判据：磁扩散时间。

$$
\tau_m=\mu\sigma L^2
\tag{22}
$$

$L$ 是磁通穿透的特征尺寸。取硅钢 $\mu_r=2000$、$\sigma=2\times10^6\ \mathrm{S/m}$、片厚 $L=0.5\ \mathrm{mm}$。

$$
\tau_m=2000\times4\pi\times10^{-7}\times2\times10^6\times(5\times10^{-4})^2=1.26\times10^{-3}\ \mathrm{s}
$$

50 Hz 时 $\omega\tau_m=0.40$，小于 1，磁准静态成立。400 Hz 时升到 3.2，超过 1，集肤效应不可忽略。这就是高频电机要用薄片的定量理由。

### 1-C.5 为什么电机用 MQS

三个理由。

第一，波长极长。50 Hz 的电磁波波长 6000 km，比电机尺寸大七个数量级。场在电机内同步建立，无需考虑传播延迟。

第二，能量以磁能为主。电机气隙的磁能密度远高于电能密度，比值为 $\mu_0 H^2/(\varepsilon_0 E^2)\sim(\mu_0/\varepsilon_0)(H/E)^2$。对常规场强，这个比值超过 $10^4$。

第三，忽略位移电流后方程退化为扩散方程。磁通在铁芯中的渗透按指数衰减，时间常数由式 (22) 给出。

```callout warn 常见错误
把 MQS 当成「低频所以不用管涡流」。MQS 只是说位移电流可忽略，涡流仍由 $\partial\mathbf{B}/\partial t$ 驱动，必须算。片厚与频率的乘积决定涡流损耗。
```

## 1-D 磁矢量位与磁标量位

直接解 $\mathbf{B}$ 要处理三个分量加一个约束。引入位函数可以降维。二维问题里，矢量位只剩一个分量，手算与有限元都用它。

### 1-D.1 矢量位与库仑规范

定义矢量位 $\mathbf{A}$ 使

$$
\mathbf{B}=\nabla\times\mathbf{A}
\tag{23}
$$

式 (23) 自动满足 $\nabla\cdot\mathbf{B}=0$，因为旋度场无散。$\mathbf{A}$ 不唯一：加上任意梯度场 $\nabla\phi$ 不改变 $\mathbf{B}$。为定解，加库仑规范。

$$
\nabla\cdot\mathbf{A}=0
\tag{24}
$$

把式 (23) 代入安培定律，用式 (8) 展开。

$$
\nabla\times(\nabla\times\mathbf{A})=\nabla(\nabla\cdot\mathbf{A})-\nabla^2\mathbf{A}=\mu\mathbf{J}
\tag{25}
$$

规范条件让第一项为零，得矢量泊松方程。

$$
\nabla^2\mathbf{A}=-\mu\mathbf{J}
\tag{26}
$$

### 1-D.2 二维泊松方程

电机二维模型里电流只有轴向分量 $J_z$。$\mathbf{A}$ 也只有 $A_z$，且与 $z$ 无关。式 (26) 退化。

$$
\frac{\partial^2A_z}{\partial x^2}+\frac{\partial^2A_z}{\partial y^2}=-\mu J_z
\tag{27}
$$

磁密由 $A_z$ 的偏导给出。

$$
B_x=\frac{\partial A_z}{\partial y},\qquad B_y=-\frac{\partial A_z}{\partial x}
\tag{28}
$$

式 (28) 是二维有限元后处理的核心。解出 $A_z$ 的节点值，按式 (28) 差分就得到磁密。

**符号解释**：

- $A_z$ 是矢量位的轴向分量，单位 Wb/m。
- $J_z$ 是电流密度轴向分量，单位 A/m²。
- $\mu$ 是磁导率，单位 H/m。
- $B_x$、$B_y$ 是磁密两个面内分量，单位 T。

**为什么单位是 Wb/m**：$\mathbf{B}=\nabla\times\mathbf{A}$ 中旋度带 1/m，所以 $A$ 的单位是 $\mathrm{T\cdot m}=\mathrm{Wb/m}$。

**一个有用的性质**：两条等 $A$ 线之间的磁通，等于两点 $A$ 值之差。二维场里等 $A$ 线就是磁力线。

### 1-D.3 边界条件

磁场在两个媒质界面上有两条条件。

$$
B_{1n}=B_{2n},\qquad H_{1t}-H_{2t}=K_s
\tag{29}
$$

法向磁密连续，来自磁通连续。切向磁场强度之差等于面电流密度 $K_s$。没有面电流时切向 $H$ 连续。

铁与空气界面 $\mu_r$ 差上千倍。由 $B_n$ 连续与 $B_t=\mu H_t$ 可得：磁力线几乎垂直进入铁芯。这就是「铁芯引导磁通」的数学表述。

### 1-D.4 磁标量位

无电流区域里 $\nabla\times\mathbf{H}=0$，可以写

$$
\mathbf{H}=-\nabla\varphi_m
\tag{30}
$$

$\varphi_m$ 是磁标量位，单位 A。它只适用于无电流区，比如齿部、轭部、气隙。槽内与绕组区有电流，必须用矢量位。

永磁体可以等效为面磁荷或体磁荷。剩磁 $B_r$ 对应磁化强度 $M=B_r/\mu_0$，磁荷密度 $\rho_m=-\nabla\cdot\mathbf{M}$。这个等效在磁路法里很好用，在第 2 卷展开。

### 1-D-例1 一维平板中的磁密分布

设无限大平板 $-a<x<a$，内有均匀轴向电流密度 $J_z$，平板外无场。由对称性 $A_z$ 只随 $x$ 变，且在中心处为零。式 (27) 变成常微分方程。

$$
\frac{d^2A_z}{dx^2}=-\mu_0J_z,\qquad A_z(0)=0
$$

积分两次并代入中心条件。

$$
A_z(x)=-\frac{\mu_0J_zx^2}{2}
$$

磁密由式 (28) 给出。

$$
B_y(x)=-\frac{dA_z}{dx}=\mu_0J_zx
$$

磁密在中心为零，表面最大，这就是槽内漏磁的线性分布。取 $a=5\ \mathrm{mm}$、$J_z=1\times10^6\ \mathrm{A/m^2}$，表面磁密

$$
B_y(a)=4\pi\times10^{-7}\times10^6\times0.005=6.28\times10^{-3}\ \mathrm{T}
$$

量级只有几毫特斯拉。槽内漏磁虽小，却决定槽漏抗，不能直接丢掉。

## 1-E 电磁场能量与坡印廷矢量

能量法把场与转矩连起来。坡印廷矢量描述功率往哪里流。气隙里功率沿径向流入转子，其密度正好等于切向应力乘线速度。

### 1-E.1 能量密度

电场与磁场的能量密度分别是

$$
w_e=\frac12\varepsilon E^2,\qquad w_m=\frac{B^2}{2\mu}
\tag{31}
$$

线性媒质中总能量是体积分。

$$
W=\iiint_V\left(\frac12\varepsilon E^2+\frac{B^2}{2\mu}\right)dV
\tag{32}
$$

电机气隙的 $w_m$ 是能量转换的载体。取 $B=0.8\ \mathrm{T}$。

$$
w_m=\frac{0.8^2}{2\times4\pi\times10^{-7}}=2.55\times10^5\ \mathrm{J/m^3}
$$

这个数看起来大，但气隙体积很小。$D=0.1\ \mathrm{m}$、$L=0.1\ \mathrm{m}$、$\delta=0.5\ \mathrm{mm}$ 时气隙体积 $1.57\times10^{-5}\ \mathrm{m^3}$，储能约 4 J。

### 1-E.2 坡印廷定理

坡印廷矢量定义为

$$
\mathbf{S}=\mathbf{E}\times\mathbf{H}
\tag{33}
$$

单位是 $\mathrm{W/m^2}$。对闭合面积分得功率流。

$$
\oiint_S\mathbf{S}\cdot d\mathbf{S}=-\frac{d}{dt}\iiint_V\left(\frac12\varepsilon E^2+\frac{B^2}{2\mu}\right)dV-\iiint_V\mathbf{J}\cdot\mathbf{E}\,dV
\tag{34}
$$

式 (34) 右边第一项是储能变化率，第二项是焦耳损耗。流入闭曲面的功率，一部分存起来，一部分变成热。

**符号解释**：

- $\mathbf{S}$ 是坡印廷矢量，单位 $\mathrm{W/m^2}$。
- $\mathbf{E}$ 是电场强度，单位 V/m。
- $\mathbf{H}$ 是磁场强度，单位 A/m。
- 负号表示流入体积为正。

### 1-E.3 气隙功率传递

气隙里有旋转磁场。取转子表面一点，磁场以速度 $v$ 掠过。动生电场为

$$
\mathbf{E}_t=\mathbf{v}\times\mathbf{B}
\tag{35}
$$

切向分量 $E_t=vB_n$。切向磁场 $H_t=B_t/\mu_0$。坡印廷矢量的径向分量为

$$
S_r=E_tH_t=\frac{vB_nB_t}{\mu_0}=v\sigma_t
\tag{36}
$$

$\sigma_t=B_nB_t/\mu_0$ 就是切向应力。对气隙面积积分得电磁功率。

$$
P=\oiint S_r\,dA=\sigma_tv\pi DL=T\omega
\tag{37}
$$

这条链把场论、应力与转矩三件事连成一条。功率密度等于应力乘速度，转矩等于应力乘面积乘半径。

### 1-E-例1 坡印廷流与转矩互校

取 $B_n=0.9\ \mathrm{T}$，$\sigma_t=20\ \mathrm{kPa}$。求所需切向磁密。

$$
B_t=\frac{\sigma_t\mu_0}{B_n}=\frac{20000\times4\pi\times10^{-7}}{0.9}=0.0279\ \mathrm{T}
$$

切向磁密只占法向的 3%。这说明转矩主要靠法向磁密「撑住」，切向分量只需很小。

再算功率。$D=0.1\ \mathrm{m}$、$L=0.1\ \mathrm{m}$、$n=3000\ \mathrm{r/min}$。

$$
v=\frac{\pi Dn}{60}=\frac{\pi\times0.1\times3000}{60}=15.71\ \mathrm{m/s}
$$

$$
P=\sigma_tv\pi DL=20000\times15.71\times\pi\times0.1\times0.1=9870\ \mathrm{W}
$$

用转矩复核。$T=\frac{\pi}{2}D^2L\sigma_t=31.4\ \mathrm{N\cdot m}$，$\omega=314.16\ \mathrm{rad/s}$。

$$
P=T\omega=31.4\times314.16=9865\ \mathrm{W}
$$

两条路差 0.05%，来自四舍五入。互校通过。

## 1-F 正交函数与傅里叶级数

气隙磁密不是纯正弦。反电势波形、电流谐波、转矩脉动都要靠傅里叶分解。傅里叶系数就是各次谐波的幅值。

### 1-F.1 三角形式

周期为 $2\pi$ 的函数可以展开为

$$
x(\theta)=a_0+\sum_{n=1}^{\infty}\left(a_n\cos n\theta+b_n\sin n\theta\right)
\tag{38}
$$

系数由正交性积分得到。

$$
a_n=\frac{1}{\pi}\int_{-\pi}^{\pi}x(\theta)\cos n\theta\,d\theta,\qquad b_n=\frac{1}{\pi}\int_{-\pi}^{\pi}x(\theta)\sin n\theta\,d\theta
\tag{39}
$$

**符号解释**：

- $x(\theta)$ 是周期波形，$\theta$ 是电角度。
- $a_0$ 是直流分量，$a_n$、$b_n$ 是余弦与正弦系数。
- $n$ 是谐波次数，$n=1$ 为基波。
- 幅值 $X_n=\sqrt{a_n^2+b_n^2}$，相位 $\varphi_n=-\arctan(b_n/a_n)$。

**适用条件**：$x$ 在一个周期内绝对可积，工程波形都满足。

**常见误用**：把机械角与电角度混用。极对数 $p>1$ 时，机械周期是电周期的 $p$ 倍。

### 1-F.2 复指数形式

用欧拉公式合并，得到更紧凑的形式。

$$
x(\theta)=\sum_{n=-\infty}^{\infty}c_ne^{jn\theta},\qquad c_n=\frac{1}{2\pi}\int_{-\pi}^{\pi}x(\theta)e^{-jn\theta}\,d\theta
\tag{40}
$$

实信号满足 $c_{-n}=c_n^*$。负频率不是物理量，只是数学配对。

复指数形式的优点是求导与积分都变成乘除 $jn$。反电势是磁链的导数，用复指数一步到位。

### 1-F.3 帕塞瓦尔定理

时域的平均功率等于各次谐波功率之和。

$$
\frac{1}{T}\int_0^T\vert x(t)\vert^2dt=\sum_{n=-\infty}^{\infty}\vert c_n\vert^2=a_0^2+\sum_{n=1}^{\infty}\frac{X_n^2}{2}
\tag{41}
$$

这条定理说明：谐波不是「额外的」，它占真实能量。忽略谐波就是忽略损耗。

### 1-F.4 典型波形的频谱

| 波形 | 谐波规律 | 基波幅值 | THD |
| --- | --- | --- | --- |
| 方波，幅值 1 | 只有奇次，$1/n$ | $4/\pi=1.273$ | 48.3% |
| 三角波，幅值 1 | 只有奇次，$1/n^2$ | $8/\pi^2=0.811$ | 12.1% |
| 梯形波，上升角 $\alpha$ | 奇次，带 $\mathrm{sinc}$ 因子 | 随 $\alpha$ 变 | 5%–30% |
| 正弦 | 只有基波 | 1 | 0% |

表内为理想波形的解析结果，实际电机波形含相带谐波与齿谐波，数值不同。

### 1-F-例1 方波的 THD

幅值 $\pm1$ 的方波，傅里叶级数为

$$
x(\theta)=\frac{4}{\pi}\left(\sin\theta+\frac{\sin3\theta}{3}+\frac{\sin5\theta}{5}+\cdots\right)
$$

有效值等于 1，因为平方后恒为 1。基波有效值

$$
X_{1,\mathrm{rms}}=\frac{4}{\pi\sqrt2}=0.9003
$$

总谐波畸变率按定义

$$
\mathrm{THD}=\frac{\sqrt{1^2-0.9003^2}}{0.9003}=\frac{0.4352}{0.9003}=48.3\%
$$

这就是六步换相 BLDC 电流波形的理论 THD 下限。实际波形有换流过程，THD 略低。

## 1-G 三相正弦量与相量

相量把正弦稳态的微分方程变成代数方程。它只对单一频率有效，这一点必须记住。

### 1-G.1 有效值与峰值

正弦量写成

$$
u(t)=\sqrt2U\cos(\omega t+\varphi_u)
\tag{42}
$$

$U$ 是有效值，$\sqrt2U$ 是峰值。有效值的定义是均方根。

$$
U=\sqrt{\frac{1}{T}\int_0^Tu^2(t)\,dt}
\tag{43}
$$

对正弦波，式 (43) 给出 $U=U_{\max}/\sqrt2$。对其它波形，系数不同。方波的有效值等于峰值。

### 1-G.2 相量与相位差

相量用复数表示幅值与初相。

$$
\underline{U}=Ue^{j\varphi_u}
\tag{44}
$$

两个同频正弦量的相位差等于相量辐角之差。电流滞后电压 $\varphi$ 时，$\underline{I}=Ie^{j(\varphi_u-\varphi)}$。

相量与瞬时值的关系是取实部。

$$
u(t)=\mathrm{Re}\left\{\sqrt2\underline{U}e^{j\omega t}\right\}
\tag{45}
$$

### 1-G.3 复功率与功率三角形

单相复功率定义为

$$
S=\underline{U}\,\underline{I}^*=UIe^{j\varphi}=P+jQ
\tag{46}
$$

实部是有功，虚部是无功。

$$
P=UI\cos\varphi,\qquad Q=UI\sin\varphi,\qquad \vert S\vert=UI
\tag{47}
$$

三相系统用每相量求和。

$$
S_3=3\underline{U}_p\underline{I}_p^*=P_3+jQ_3
\tag{48}
$$

换成线电压 $U_{LL}=\sqrt3U_p$ 与线电流 $I_L=I_p$（星形接法）。

$$
P_3=\sqrt3U_{LL}I_L\cos\varphi,\qquad Q_3=\sqrt3U_{LL}I_L\sin\varphi
\tag{49}
$$

**符号解释**：

- $U_{LL}$ 是线电压有效值，单位 V。
- $I_L$ 是线电流有效值，单位 A。
- $\varphi$ 是相电压与相电流的相位差。
- $\sqrt3$ 来自 $U_{LL}=\sqrt3U_p$，仅对星形或等效星形成立。

### 1-G-例1 三相功率与无功

一台电机线电压 380 V，线电流 20 A，功率因数 0.85。求有功、视在功率与无功。

$$
S_3=\sqrt3\times380\times20=13163\ \mathrm{VA}
$$

$$
P_3=13163\times0.85=11189\ \mathrm{W}
$$

$$
Q_3=\sqrt{13163^2-11189^2}=6933\ \mathrm{var}
$$

用 $\sin\varphi$ 复核。$\varphi=\arccos0.85=31.79^\circ$，$\sin\varphi=0.5268$。

$$
Q_3=\sqrt3\times380\times20\times0.5268=6934\ \mathrm{var}
$$

两式一致。功率因数 0.85 意味着约 53% 的视在功率在来回交换，不做事。

## 1-H 复数与旋转矢量

三相电流在空间上差 120°，在时间上也差 120°。用复数表示，空间与时间合成一个旋转矢量。这是第 3 卷坐标变换的数学基础。

### 1-H.1 欧拉公式与旋转

$$
e^{j\theta}=\cos\theta+j\sin\theta
\tag{50}
$$

乘以 $e^{j\omega t}$ 就是逆时针旋转。乘以 $e^{-j\omega t}$ 是顺时针旋转。

$$
\mathrm{Re}\left\{e^{j(\omega t+\varphi)}\right\}=\cos(\omega t+\varphi)
\tag{51}
$$

### 1-H.2 相量旋转与瞬时值

相量本身不动。旋转因子 $e^{j\omega t}$ 带着它转。投影到实轴得瞬时值。

这个图像解释了三件事：

- 频率是旋转速度。
- 相位是初始角度。
- 幅值是矢量长度。

### 1-H.3 瞬时功率的两倍频

设 $u=\sqrt2U\cos\omega t$，$i=\sqrt2I\cos(\omega t-\varphi)$。瞬时功率为

$$
p=ui=2UI\cos\omega t\cos(\omega t-\varphi)
\tag{52}
$$

用积化和差。

$$
p=UI\cos\varphi+UI\cos(2\omega t-\varphi)
\tag{53}
$$

第一项是平均功率，第二项是两倍频脉动。单相设备的功率每秒脉动 100 次（50 Hz 电网）。

三相平衡时，三个两倍频项互差 240°，和为零。

$$
p_3=\sum_{k=1}^{3}p_k=3UI\cos\varphi
\tag{54}
$$

三相功率恒定，这是三相制的最大优点。转矩脉动因此消失，只有谐波才带来残余脉动。

```callout warn 常见错误
把式 (53) 的第二项当成「无功功率」。无功是交换功率的幅值，不是瞬时脉动。$Q=UI\sin\varphi$，脉动幅值也是 $UI$，两者数值接近但物理含义不同。
```

## 1-I 拉普拉斯变换与传递函数

拉氏变换把微分方程变成代数方程。电流环、速度环的整定都靠它。

### 1-I.1 定义与基本性质

$$
F(s)=\int_0^{\infty}f(t)e^{-st}\,dt
\tag{55}
$$

$s=\sigma+j\omega$ 是复频率。收敛域由 $\sigma$ 决定。

| 性质 | 时域 | 复频域 |
| --- | --- | --- |
| 线性 | $af+bg$ | $aF+bG$ |
| 微分 | $df/dt$ | $sF(s)-f(0)$ |
| 积分 | $\int f$ | $F(s)/s$ |
| 延迟 | $f(t-\tau)$ | $e^{-s\tau}F(s)$ |
| 终值 | $f(\infty)$ | $\lim_{s\to0}sF(s)$ |

终值定理有前提：$sF(s)$ 的极点全在左半平面。阶跃输入下的稳态误差计算靠它。

### 1-I.2 一阶系统

RL 电路的方程是

$$
L\frac{di}{dt}+Ri=u
\tag{56}
$$

零初值下取拉氏变换。

$$
G(s)=\frac{I(s)}{U(s)}=\frac{1}{Ls+R}=\frac{1/R}{1+s\tau},\qquad \tau=\frac{L}{R}
\tag{57}
$$

阶跃响应为

$$
i(t)=\frac{U}{R}\left(1-e^{-t/\tau}\right)
\tag{58}
$$

**符号解释**：

- $L$ 是电感，单位 H。
- $R$ 是电阻，单位 Ω。
- $\tau=L/R$ 是时间常数，单位 s。
- $U/R$ 是稳态电流，单位 A。

**适用条件**：线性、集中参数、电阻不随温度变。

**常见误用**：把 $\tau$ 当成「到 63% 的时间」却用 95% 的读数去算。63.2% 对应一个 $\tau$，95% 对应三个 $\tau$。

### 1-I.3 二阶系统

标准形式为

$$
G(s)=\frac{\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2}
\tag{59}
$$

$\omega_n$ 是无阻尼自然频率，$\zeta$ 是阻尼比。阶跃响应的超调量为

$$
M_p=\exp\left(-\frac{\pi\zeta}{\sqrt{1-\zeta^2}}\right)
\tag{60}
$$

$\zeta=0.707$ 时超调 4.3%，这是工程上常用的最佳阻尼。$\zeta=0.5$ 时超调 16.3%。$\zeta\ge1$ 无超调。

### 1-I.4 电机中的典型环节

| 环节 | 传递函数 | 时间常数 | 量级 |
| --- | --- | --- | --- |
| 电枢回路 | $1/(Ls+R)$ | $L/R$ | 1–20 ms |
| 机械惯性 | $1/(Js+B_\omega)$ | $J/B_\omega$ | 0.1–10 s |
| 电流环闭路 | 一阶近似 | $1/\omega_c$ | 0.1–1 ms |
| 速度环闭路 | 一阶近似 | $1/\omega_{c,\omega}$ | 3–30 ms |

表内为量级，不是标准值。时间常数跨三个数量级，这是三环能分开整定的原因。

### 1-I-例1 RL 阶跃响应

取 $R=0.1\ \Omega$，$L=1\ \mathrm{mH}$，$U=10\ \mathrm{V}$。求时间常数、稳态电流与 1 ms 时的电流。

$$
\tau=\frac{L}{R}=\frac{0.001}{0.1}=0.01\ \mathrm{s}=10\ \mathrm{ms}
$$

$$
I_{ss}=\frac{U}{R}=\frac{10}{0.1}=100\ \mathrm{A}
$$

1 ms 时 $t/\tau=0.1$。

$$
i(1\ \mathrm{ms})=100\left(1-e^{-0.1}\right)=100\times0.0952=9.52\ \mathrm{A}
$$

只到稳态的 9.5%。这说明 1 ms 内电流环只能把电流拉到一小部分，带宽受限。

## 1-J 数值方法与有限元

解析解只对少数几何存在。电机有槽、有齿、有磁桥，只能数值求解。有限元是主流方法。

### 1-J.1 加权残差与伽辽金法

微分方程写成算子形式 $\mathcal{L}A=f$。近似解 $\tilde A=\sum N_jA_j$ 代入后有余量。

$$
\mathcal{R}=\mathcal{L}\tilde A-f\neq0
\tag{61}
$$

加权残差要求余量在权函数上投影为零。

$$
\int_\Omega \mathcal{R}w_i\,d\Omega=0
\tag{62}
$$

伽辽金法取权函数等于形函数，$w_i=N_i$。它对自伴算子给出对称矩阵，这是有限元的标准做法。

### 1-J.2 二维磁场的弱形式

从式 (27) 出发，乘权函数并分部积分。

$$
\int_\Omega\nu\left(\frac{\partial A}{\partial x}\frac{\partial w}{\partial x}+\frac{\partial A}{\partial y}\frac{\partial w}{\partial y}\right)d\Omega=\int_\Omega Jw\,d\Omega+\oint_\Gamma\nu\frac{\partial A}{\partial n}w\,d\Gamma
\tag{63}
$$

$\nu=1/\mu$ 是磁阻率。边界积分项在齐次边界上为零。

**符号解释**：

- $A$ 是矢量位轴向分量，单位 Wb/m。
- $w$ 是权函数（形函数），无量纲。
- $\nu$ 是磁阻率，单位 m/H。
- $\Omega$ 是求解域，$\Gamma$ 是其边界。
- $\partial A/\partial n$ 是法向导数。

**适用条件**：二维、忽略端部、材料各向同性。

**常见误用**：把 $\nu$ 当成 $\mu$。硅钢的 $\mu_r$ 上千，$\nu$ 很小，用错会让刚度矩阵差 10⁶ 倍。

### 1-J.3 有限元流程

```flow LR
(几何清理) -> (材料曲线)
(材料曲线) -> (网格划分)
(网格划分) -> (激励边界)
(激励边界) -> (方程组求解)
(方程组求解) -> (后处理)
```

每一步都可能返工。几何清理去掉倒角与小孔，否则网格量爆炸。材料曲线要给全 BH 曲线，不能只给一个 $\mu_r$。网格在气隙与齿顶加密，因为那里磁密梯度最大。激励要分清电流源与电压源。后处理算反电势、转矩、损耗。

### 1-J.4 网格与误差

误差来自三处：

- 几何离散：曲线用折线逼近。
- 场离散：单元内用线性或二次插值。
- 迭代：非线性材料的收敛容差。

气隙至少放三层单元。齿顶圆角处要局部加密。二阶三角形单元比一阶精度高，但未知量翻倍。

转矩计算对网格敏感。虚功法与麦克斯韦应力法结果可能差 5%。报告转矩时要写清方法与网格。

### 1-J.5 非线性迭代

硅钢的 $\mu$ 随 $B$ 变，方程组是非线性的。常用牛顿–拉夫逊迭代。

$$
\mathbf{K}(\mathbf{A}^{(k)})\delta\mathbf{A}=-\mathbf{R}(\mathbf{A}^{(k)}),\qquad \mathbf{A}^{(k+1)}=\mathbf{A}^{(k)}+\delta\mathbf{A}
\tag{64}
$$

$\mathbf{K}$ 是刚度矩阵，$\mathbf{R}$ 是残差。收敛判据常用残差范数小于 $10^{-4}$ 或磁密变化小于 0.1%。

欠松弛可以防止发散。步长取 0.5–0.8，代价是迭代次数增加。

## 1-K 坐标系与变换

坐标变换在电机里出现两次：一次是空间旋转，一次是三相到两相。两次都用矩阵，性质不同。

### 1-K.1 正交矩阵

方阵 $\mathbf{Q}$ 满足

$$
\mathbf{Q}^{\mathsf T}\mathbf{Q}=\mathbf{Q}\mathbf{Q}^{\mathsf T}=\mathbf{I}
\tag{65}
$$

则称正交矩阵。它保持内积与长度不变。

$$
(\mathbf{Q}\mathbf{x})^{\mathsf T}(\mathbf{Q}\mathbf{y})=\mathbf{x}^{\mathsf T}\mathbf{y}
\tag{66}
$$

正交变换不改变功率，这是功率不变变换的理论基础。

### 1-K.2 旋转矩阵

二维旋转矩阵为

$$
\mathbf{R}(\theta)=
\begin{bmatrix}
\cos\theta & -\sin\theta \\
\sin\theta & \cos\theta
\end{bmatrix}
\tag{67}
$$

行列式为 1。逆矩阵等于转置，也等于 $\mathbf{R}(-\theta)$。

三维绕 $z$ 轴旋转形式相同，第三行第三列为 1。电机轴向就是 $z$ 轴，所以二维旋转够用。

反射矩阵行列式为 −1。它改变手性，不能表示刚体旋转。Clarke 变换的 $3\times2$ 矩阵既不是旋转也不是反射，它是降维投影。

### 1-K.3 相似变换与特征值

同一个线性算子在不同基下表示为相似矩阵。

$$
\mathbf{A}'=\mathbf{P}^{-1}\mathbf{A}\mathbf{P}
\tag{68}
$$

相似矩阵有相同的特征值。电机的 $dq$ 模型就是把三相电感矩阵对角化。对角化后 $L_d$、$L_q$ 就是特征值。

$$
\mathbf{L}_{dq}=\mathbf{P}^{-1}\mathbf{L}_{abc}\mathbf{P}=\mathrm{diag}(L_d,L_q)
\tag{69}
$$

这一步解释了为什么 $dq$ 坐标下没有互感。不是物理上不存在，是选对了基。

### 1-K.4 雅可比与坐标换元

从参考单元 $(\xi,\eta)$ 到物理单元 $(x,y)$ 的映射由雅可比矩阵描述。

$$
\mathbf{J}=
\begin{bmatrix}
\dfrac{\partial x}{\partial\xi} & \dfrac{\partial x}{\partial\eta} \\[6pt]
\dfrac{\partial y}{\partial\xi} & \dfrac{\partial y}{\partial\eta}
\end{bmatrix}
\tag{70}
$$

面积微元按行列式缩放。

$$
dx\,dy=\vert\det\mathbf{J}\vert\,d\xi\,d\eta
\tag{71}
$$

$\det\mathbf{J}\le0$ 说明单元翻转，网格必须重划。这是有限元前处理最常见的报错原因。

## 1-L 量纲示例与常见错误

前面各节的公式都能用量纲自检。本节集中列出电机计算里最高频的单位错误。

### 1-L.1 磁学量的单位链

$B=\mu H$ 的量纲检验：

$$
\mathrm{T}=\frac{\mathrm{H}}{\mathrm{m}}\cdot\frac{\mathrm{A}}{\mathrm{m}}=\frac{\mathrm{Wb}}{\mathrm{A\cdot m}}\cdot\frac{\mathrm{A}}{\mathrm{m}}=\frac{\mathrm{Wb}}{\mathrm{m^2}}
$$

链闭合。三个等式分别用了 $\mathrm{H}=\mathrm{Wb/A}$ 与 $\mathrm{T}=\mathrm{Wb/m^2}$。

磁通的单位链：

$$
\mathrm{Wb}=\mathrm{T\cdot m^2}=\mathrm{V\cdot s}=\mathrm{J/A}
$$

四条等号都成立。最后一条来自 $1\ \mathrm{V}=1\ \mathrm{J/C}$ 与 $1\ \mathrm{C}=1\ \mathrm{A\cdot s}$。

电感的单位链：

$$
\mathrm{H}=\frac{\mathrm{Wb}}{\mathrm{A}}=\frac{\mathrm{V\cdot s}}{\mathrm{A}}=\frac{\mathrm{J}}{\mathrm{A^2}}
$$

最后一条在能量法里最有用：$W=\frac12Li^2$ 的量纲是 $\mathrm{H\cdot A^2}=\mathrm{J}$。

### 1-L.2 弧度与转

弧度是无量纲量。一圈等于 $2\pi$ rad，也等于 360°。三套单位混用是高频错误。

| 场景 | 正确单位 | 错误写法 |
| --- | --- | --- |
| 电角度 | rad 或 ° | 用转数 |
| 机械角度 | rad 或 ° | 与电角度混用 |
| 角速度 | rad/s | r/min 直接代入 |
| 频率 | Hz | rad/s |

电角度与机械角度的关系是

$$
\theta_e=p\theta_r,\qquad \omega_e=p\omega_r
\tag{72}
$$

$p$ 是极对数。四极电机 $p=2$，机械转一圈电角度转两圈。

### 1-L.3 转矩与能量的量纲

转矩与能量同为 $\mathrm{N\cdot m}$，但含义不同。转矩是力乘力臂，能量是力乘位移。区别在弧度：$1\ \mathrm{N\cdot m}$ 转矩转 1 rad 做 $1\ \mathrm{J}$ 功。

因为 rad 无量纲，两者在量纲上无法区分。工程上靠符号与上下文区分：$T$ 是转矩，$W$ 是能量。

### 1-L.4 常见错误清单

```callout warn 常见错误
1. 气隙用 mm 直接代入磁阻公式，结果差 1000 倍。
2. 把 r/min 当 rad/s 代入 $P=T\omega$，功率差 9.55 倍。
3. 磁密用 Gs 代入 SI 公式，结果差 $10^4$ 倍。
4. 电角度当机械角度，极对数 $p$ 被漏掉。
5. 三相功率漏掉 $\sqrt3$，或把线电压当相电压。
6. 幅值不变变换的 $3/2$ 漏掉，转矩差 1.5 倍。
7. 把 $\mu_r$ 当成 $\mu$ 代入，磁阻差三个数量级。
8. 频率与角频率混用，$X=\omega L$ 算错 $2\pi$ 倍。
```

### 1-L.5 三步自检法

任何计算结果出来，先做三步检查。

1. 量纲对不对。两边单位是否一致。
2. 数量级对不对。气隙磁密应在 0.5–1.1 T。
3. 极限对不对。电流为零时转矩应为零。

三步都过，结果才可信。三步任一失败，回头查单位。

## 1-M 自检

| 问题 | 一句话答案 |
| --- | --- |
| 9550 系数从哪来 | $60\times1000/(2\pi)$ 的单位换算 |
| 转矩与能量量纲相同吗 | 相同，靠弧度与上下文区分 |
| 磁通连续对应哪个算子 | 散度，$\nabla\cdot\mathbf{B}=0$ |
| 磁场为什么用矢量位 | 自动满足无散，二维只剩一个分量 |
| 库仑规范的作用 | 让矢量泊松方程去掉梯度项 |
| MQS 的判据是什么 | $\omega\varepsilon/\sigma\ll1$ 与 $\omega\tau_m\ll1$ |
| 坡印廷矢量在气隙的方向 | 径向，密度等于应力乘线速度 |
| 帕塞瓦尔定理说明什么 | 谐波占真实能量，不能忽略 |
| 单相瞬时功率为何两倍频 | 两个正弦相乘产生和频与差频 |
| 三相功率为何恒定 | 三个两倍频项互差 120°，和为零 |
| 终值定理的前提 | $sF(s)$ 极点全在左半平面 |
| 伽辽金法为何对称 | 权函数取形函数，算子自伴 |
| 旋转矩阵的逆是什么 | 转置，也等于反向旋转 |
| 雅可比行列式为负说明什么 | 单元翻转，网格要重划 |
| 四极电机机械角与电角度比 | 1:2，$p=2$ |

---

[返回总览](index.html) · [下一卷 →](02-magnetic-circuit.html)
