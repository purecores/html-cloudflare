---
template: doc
theme: paper
title: 第 20 卷 · 速查手册
subtitle: 电机知识库 · 扩展版
file: 20-reference
outline: right
source: 电机知识库 · 第 20 卷
---

[← 返回总览](index.html)　前置：全部

本卷是全库的索引层，把 19 卷的公式、单位、量级、材料、标准与术语收在一处。读到一半忘了某个符号的含义，或者要现场估算一个数，翻这一卷。它不替代推导，只给出结论、单位与出处卷号。

```callout info 本卷前置
- 全库其余 19 卷都读过，本卷才发挥索引作用。
- 公式推导见 [第 1 卷 · 数学与电磁场基础](01-math-em.html) 与 [第 2 卷 · 磁路、磁材料与能量法](02-magnetic-circuit.html)。
- 参数来源见 [第 6 卷 · 永磁同步电机与无刷直流](06-pmsm.html) 与 [第 7 卷 · 异步电机与双馈](07-induction.html)。
- 测试与实测值见 [第 19 卷 · 测试、故障诊断与维护](19-test-fault.html)。
```

**本卷代号**

| 代号 | 节 | 代号 | 节 |
| --- | --- | --- | --- |
| 20-A | 使用说明与量纲纪律 | 20-B | 公式索引 |
| 20-C | 公式索引 | 20-D | 公式索引 |
| 20-E | 公式索引 | 20-F | 公式索引 |
| 20-G | 常数与单位换算 | 20-H | 典型量级表 |
| 20-I | 符号坑 | 20-J | 材料速查 |
| 20-K | 极槽配合与绕组系数 | 20-L | 变频器与电机匹配 |
| 20-M | 标准清单 | 20-N | 术语中英对照 |
| 20-O | 学习路径与 30 天计划 | 20-P | 十个速算公式 |
| 20-Q | 公式索引 | 20-R | 铭牌读法与估算实例 |
| 20-S | 常见错误 30 条 | 20-T | 自检 |

小节号形如 `20-A.1`，算例号形如 `20-A-例1`。跨卷引用写「第 9 卷 9-F 节」，卷内引用写「本卷 20-F 节」。全库代号见[代号总表](codes.html)。

**本卷符号**

| 符号 | 含义 | 单位 |
| --- | --- | --- |
| $p$ | 极对数 | — |
| $q$ | 每极每相槽数 | — |
| $A$ | 面积，m² | A/m |
| $J$ | 转动惯量，kg·m² | kg·m² 或 A/mm² |
| $\delta$ | 气隙长度，m | m |
| $\sigma$ | 切向应力，Pa | Pa 或 rad |
| $\lambda$ | 导热系数， | Wb |
| $B$ | 磁密，T | T |
| $P$ | 功率 | W |
| $T$ | 电磁转矩，N·m | N·m |

字母在全库另有含义时，以[符号总表](symbols.html)为准。本卷内的定义优先于全库约定。

## 20-A 使用说明与量纲纪律

### 20-A.1 本卷怎么用

四个入口：查公式、查单位、查量级、查术语。

先看 A 节的约定，再按需要跳到对应节。每节都能独立读。

公式表只给结果单位，不给推导。要推导回到原卷。

### 20-A.2 三步读公式法

第一步看坐标系。abc、αβ、dq 的系数不同。

第二步看峰值还是有效值。转矩公式多用峰值，铭牌多用有效值。

第三步看单位与量纲。电角度还是机械角度，每相还是三相。

约定错了，数就全错。公式本身不难，难的是背后的约定。

### 20-A.3 量纲纪律

任何等式两端量纲必须一致。这是最便宜的自检。

三个高频错误：把 rad/s 与 r/min 混用，把 mH 当 H 代入，把 mm 当 m 代入。

$$1\ \mathrm{r/min}=\frac{2\pi}{60}\ \mathrm{rad/s}=0.10472\ \mathrm{rad/s}$$

把转速代入 $P=T\omega_r$ 时，若 $n$ 用 r/min，必须先乘 0.10472。

### 20-A.4 有效数字与量级

工程估算保留 2–3 位有效数字。再多没有意义。

量级表里的区间是经验范围，不是标准值。选型以厂家数据表为准。

```callout warn 常见错误
把量级表的中值当保证值写进合同。表里写的是「常见范围」，个体差异可达 ±30%。
```

## 20-B 公式索引：磁路与电磁

### 20-B.1 磁路与磁场

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 磁路欧姆定律 | $R_m=\dfrac{l}{\mu_0\mu_r A}$ | 1/H | 线性磁路 |
| 磁通 | $\Phi=\dfrac{F}{R_m}$ | Wb | 无饱和 |
| 安培环路 | $F=NI=\oint H\,\mathrm{d}l$ | A | 恒定 |
| 磁密 | $B=\dfrac{\Phi}{A}$ | T | 均匀截面 |
| 磁场强度 | $H=\dfrac{B}{\mu_0\mu_r}$ | A/m | 线性段 |
| 串联磁阻 | $R_{m,\Sigma}=\sum R_{mi}$ | 1/H | 同一磁通 |
| 并联磁阻 | $\dfrac{1}{R_{m,\Sigma}}=\sum\dfrac{1}{R_{mi}}$ | 1/H | 同一磁势 |
| 气隙磁阻 | $R_\delta=\dfrac{\delta}{\mu_0 A_\delta}$ | 1/H | 忽略边缘 |
| Carter 系数 | $k_C=\dfrac{\tau_s}{\tau_s-\gamma\delta}$ | 无量纲 | 开口槽 |
| 有效气隙 | $\delta_e=k_C\delta$ | m | 槽口修正 |
| 永磁工作点 | $B_g=\dfrac{B_r h_m}{h_m+\mu_r\delta_e}$ | T | 无漏磁 |
| 漏磁系数 | $\sigma_l=\dfrac{\Phi_m}{\Phi_\delta}$ | 无量纲 | 经验取值 |

表中符号：$R_m$ 磁阻，$l$ 磁路长度，$A$ 截面积，$F$ 磁动势，$N$ 匝数，$\tau_s$ 槽距，$\gamma$ 槽口系数，$h_m$ 磁钢厚度，$B_r$ 剩磁。

气隙磁阻占总磁阻 70%–90%。这是电机能用磁路法手算的根本原因。

### 20-B.2 感应与磁链

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 磁链 | $\lambda=N\Phi$ | Wb | 单匝链合 |
| 电感 | $L=\dfrac{N^2}{R_m}$ | H | 线性 |
| 感应电势 | $E=4.44fNk_w\Phi_m$ | V | 正弦、每相有效值 |
| 变压器电势 | $E=4.44fN\Phi_m$ | V | 无绕组系数 |
| 方波电势 | $E=4fN\Phi_m$ | V | 方波、每相 |
| 反电势 | $e=-\dfrac{\mathrm{d}\lambda}{\mathrm{d}t}$ | V | 瞬时 |
| 旋转反电势 | $e=-\omega_e\dfrac{\mathrm{d}\lambda}{\mathrm{d}\theta_e}$ | V | 匀速 |
| 电频率 | $f=\dfrac{pn}{60}$ | Hz | 稳态 |
| 电角速度 | $\omega_e=p\omega_r$ | rad/s | 刚体 |
| 每极磁通 | $\Phi_p=\dfrac{2}{\pi}B_g\tau_p L$ | Wb | 正弦气隙磁密 |

系数 4.44 来自 $2\pi/\sqrt2$。方波用 4.0，梯形波介于两者之间。

### 20-B.3 能量与力

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 磁能 | $W=\dfrac{1}{2}Li^2$ | J | 线性电感 |
| 磁共能 | $W'=\int i\,\mathrm{d}\lambda$ | J | 一般 |
| 电磁转矩 | $T=\left.\dfrac{\partial W'}{\partial\theta}\right\vert_{i}$ | N·m | 恒流 |
| 麦克斯韦法向应力 | $\sigma_n=\dfrac{B^2}{2\mu_0}$ | Pa | 表面 |
| 麦克斯韦切向应力 | $\sigma_t=\dfrac{B_nB_t}{\mu_0}$ | Pa | 表面 |
| 气隙功率 | $P_\delta=T\omega_s$ | W | 稳态 |
| 能量密度 | $w=\dfrac{B^2}{2\mu_0}$ | J/m³ | 气隙 |

$B=0.9$ T 时法向应力约 322 kPa。切向应力通常只有它的 5%–15%。

转矩密度受切向应力限。这就是电机做得又大又重的根本原因。

### 20-B.4 磁材料与损耗

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 磁滞损耗 | $P_h=k_hfB^\alpha$ | W | $\alpha$ 取 1.6–2.0 |
| 涡流损耗 | $P_e=k_ef^2B^2$ | W | 薄片 |
| 异常损耗 | $P_a=k_af^{1.5}B^{1.5}$ | W | Bertotti |
| 总铁耗 | $P_{fe}=P_h+P_e+P_a$ | W | 叠片 |
| 涡流损耗系数 | $k_e=\dfrac{\pi^2d^2}{6\rho}$ | W/(m³·T²·Hz²) | $d$ 片厚 |
| 永磁涡流 | $P_{pm}\propto\dfrac{B^2\omega^2h^2}{\rho}$ | W | 分段后下降 |

$d$ 是硅钢片厚，$\rho$ 是电阻率。片厚减半，涡流损耗降到四分之一。

## 20-C 公式索引：转矩与运行

### 20-C.1 转矩与功率

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 转矩与功率 | $T=9550\dfrac{P}{n}$ | N·m | $P$ 用 kW |
| 机械功率 | $P_m=T\omega_r=\dfrac{2\pi nT}{60}$ | W | 稳态 |
| 加速转矩 | $T_a=J\dfrac{\mathrm{d}\omega_r}{\mathrm{d}t}$ | N·m | 刚体 |
| 惯量折算 | $J_{eq}=J_m+J_L\left(\dfrac{n_L}{n_m}\right)^2$ | kg·m² | 齿轮传动 |
| 制动能量 | $W_b=\dfrac{1}{2}J\omega_r^2$ | J | 一次停机 |
| 发热功率 | $P_{loss}=T_L\omega_r$ | W | 持续堵转 |

$P$ 用 kW 时系数取 9550；用 W 时取 9.55。

### 20-C.2 同步机

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 同步转速 | $n_s=\dfrac{60f}{p}$ | r/min | 稳态 |
| 功角特性 | $P_{em}=\dfrac{3UE}{X_d}\sin\delta$ | W | 隐极 |
| 凸极功角 | $P_{em}=\dfrac{3UE}{X_d}\sin\delta+\dfrac{3U^2}{2}\left(\dfrac{1}{X_q}-\dfrac{1}{X_d}\right)\sin2\delta$ | W | 凸极 |
| 最大功率 | $P_{max}=\dfrac{3UE}{X_d}$ | W | $\delta=90^\circ$ |
| 比整步功率 | $P_s=\dfrac{3UE}{X_d}\cos\delta$ | W/rad | 小扰动 |
| 摇摆方程 | $J\dfrac{\mathrm{d}^2\delta}{\mathrm{d}t^2}=T_m-T_e$ | N·m | 单机无穷大 |
| 励磁电势 | $E_0=4.44fNk_w\Phi_f$ | V | 每相 |

$U$ 与 $E$ 都是每相有效值。线电压要除以 $\sqrt3$。

### 20-C.3 异步机

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 转差率 | $s=\dfrac{n_s-n}{n_s}$ | 无量纲 | 稳态 |
| 转子频率 | $f_r=sf$ | Hz | 稳态 |
| 转子电势 | $E_r=sE_0$ | V | 折算前 |
| 电磁转矩 | $T=\dfrac{3I_r'^2R_r'}{s\omega_s}$ | N·m | 每相折算 |
| 临界转差 | $s_m=\dfrac{R_r'}{\sqrt{R_s^2+X_k^2}}$ | 无量纲 | 忽略励磁 |
| 最大转矩 | $T_{max}=\dfrac{3U^2}{2\omega_s\left(R_s+\sqrt{R_s^2+X_k^2}\right)}$ | N·m | 忽略励磁 |
| Kloss 公式 | $T=\dfrac{2T_{max}}{\dfrac{s}{s_m}+\dfrac{s_m}{s}}$ | N·m | 手算趋势 |
| 气隙功率 | $P_\delta=\dfrac{P_m}{1-s}$ | W | 稳态 |
| 转子铜耗 | $P_{cu,r}=sP_\delta$ | W | 稳态 |
| 转差频率 | $\omega_{sl}=\dfrac{1}{T_r}\dfrac{i_q}{i_d}$ | rad/s | 磁场定向 |

Kloss 公式在 $s=s_m$ 处精确，两端有 10%–20% 误差。

### 20-C.4 主要尺寸与输出方程

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 输出方程 | $T=\dfrac{\pi}{2}D^2L\sigma$ | N·m | 切向应力法 |
| 电负荷 | $A=\dfrac{2mNI}{\pi D}$ | A/m | 每相串联 |
| 磁负荷 | $B_\delta=\dfrac{\Phi_p}{\tau_pL}$ | T | 每极 |
| 极距 | $\tau_p=\dfrac{\pi D}{2p}$ | m | 圆周 |
| 齿宽 | $b_t=\dfrac{B_g\tau_s}{B_tk_{Fe}}$ | m | 齿磁密 |
| 轭厚 | $h_y=\dfrac{\Phi_p}{2B_yLk_{Fe}}$ | m | 轭磁密 |
| 匝数 | $N=\dfrac{E}{4.44fk_w\Phi_p}$ | 匝 | 每相 |
| 槽满率 | $k_{fill}=\dfrac{N_tA_{wire}}{A_{slot}}$ | 无量纲 | 裸铜 |
| 切向应力上限 | $\sigma_{max}\approx A B_\delta$ | Pa | 量级 |

$\sigma$ 的经验值：自然冷却 5–15 kPa，风冷 15–25 kPa，液冷 25–50 kPa。

## 20-D 公式索引：控制与调制

### 20-D.1 坐标变换

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| Clarke 变换 | $i_\alpha=\dfrac{2}{3}\left(i_a-\dfrac{i_b}{2}-\dfrac{i_c}{2}\right)$ | A | 幅值不变 |
| Clarke 逆变换 | $i_a=i_\alpha,\quad i_b=-\dfrac{i_\alpha}{2}+\dfrac{\sqrt3}{2}i_\beta$ | A | 零序为零 |
| Park 变换 | $i_d=i_\alpha\cos\theta_e+i_\beta\sin\theta_e$ | A | 角度为电角 |
| Park 反变换 | $i_\alpha=i_d\cos\theta_e-i_q\sin\theta_e,\quad i_\beta=i_d\sin\theta_e+i_q\cos\theta_e$ | A | 同上 |
| 空间矢量模 | $\vert \mathbf{i}_s \vert =\sqrt{i_d^2+i_q^2}$ | A | 幅值不变 |
| 转矩系数 | $k_T=\dfrac{3}{2}p\psi_f$ | N·m/A | 幅值不变、电流峰值 |
| 功率校验 | $P=\dfrac{3}{2}\left(u_di_d+u_qi_q\right)$ | W | 幅值不变 |

幅值不变变换的转矩公式带 $3/2$，功率不变变换不带。

### 20-D.2 电流环与带宽

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 电流环比例增益 | $K_p=L\omega_c$ | Ω | 零极点抵消 |
| 电流环积分增益 | $K_i=R\omega_c$ | Ω/s | 同上 |
| 环路带宽 | $\omega_c=\dfrac{K_p}{L}$ | rad/s | 一阶近似 |
| 带宽与上升时间 | $t_r\approx\dfrac{2.2}{\omega_c}$ | s | 一阶 |
| 速度环增益 | $K_{\omega}=J\omega_{c,\omega}$ | N·m·s/rad | 惯量匹配 |
| 位置环带宽 | $\omega_{c,\theta}=K_\theta$ | rad/s | 比例位置环 |
| 延迟相位损失 | $\varphi_d=-\omega T_d$ | rad | 纯延迟 |
| 采样延迟 | $T_d=1.5T_s$ | s | 单次更新 |

三环带宽按 5–10 倍分离。内环带宽不足，外环再好也稳不住。

### 20-D.3 调制与母线

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 调制比 | $m=\dfrac{U_{ref}}{U_{dc}/\sqrt3}$ | 无量纲 | SVPWM |
| SVPWM 相电压峰值 | $\hat U_{ph}=\dfrac{U_{dc}}{\sqrt3}$ | V | 线性区 |
| SPWM 相电压峰值 | $\hat U_{ph}=\dfrac{U_{dc}}{2}$ | V | 线性区 |
| 母线利用率比 | $\dfrac{2}{\sqrt3}=1.1547$ | 无量纲 | 对 SPWM |
| 整流母线 | $U_{dc}\approx1.35U_{LL}$ | V | 三相全桥 |
| 空载母线 | $U_{dc0}\approx\sqrt2U_{LL}$ | V | 电容滤波 |
| 伏秒平衡 | $u_{ref}T_s=U_xT_x+U_yT_y+U_0T_0$ | V·s | 两电平 |
| 电流纹波 | $\Delta I_{pp}=\dfrac{U_{dc}D\left(1-D\right)}{Lf_{sw}}$ | A | 单相斩波 |
| 死区电压误差 | $\Delta U=T_d f_{sw}U_{dc}$ | V | 每开关周期 |
| 开关损耗 | $P_{sw}=f_{sw}\left(E_{on}+E_{off}\right)$ | W | 线性近似 |

$D$ 是占空比，$f_{sw}$ 是开关频率，$T_d$ 是死区时间。

### 20-D.4 弱磁与限幅

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 电压极限 | $\left(L_qi_q\right)^2+\left(L_di_d+\psi_f\right)^2\le\left(\dfrac{U_{max}}{\omega_e}\right)^2$ | Wb² | 稳态 |
| 电流极限 | $i_d^2+i_q^2\le I_{max}^2$ | A² | 热约束 |
| 基速 | $\omega_b=\dfrac{U_{max}}{\sqrt{\psi_f^2+\left(L_qI_{max}\right)^2}}$ | rad/s | 表贴近似 |
| MTPA 直轴电流 | $i_d=\dfrac{\psi_f-\sqrt{\psi_f^2+8\left(L_q-L_d\right)^2I_s^2}}{4\left(L_q-L_d\right)}$ | A | 凸极 |
| 特征电流 | $I_{ch}=\dfrac{\psi_f}{L_d}$ | A | 弱磁起点 |
| 短路电流 | $I_{sc}=\dfrac{\psi_f}{L_d}$ | A | 与特征电流同值 |
| 弱磁深度 | $k_{fw}=\dfrac{\omega_e}{\omega_b}$ | 无量纲 | 恒功率区 |

表贴式电机 $L_d=L_q$，MTPA 退化为 $i_d=0$。

## 20-E 公式索引：损耗与热

### 20-E.1 损耗

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 定子铜耗 | $P_{cu}=3I^2R_s$ | W | 每相有效值 |
| 交流电阻系数 | $k_{ac}=\dfrac{R_{ac}}{R_{dc}}$ | 无量纲 | 高频 |
| 集肤深度 | $\delta_s=\sqrt{\dfrac{2\rho}{\omega\mu_0}}$ | m | 导体 |
| 铁耗 | $P_{fe}=k_hfB^\alpha+k_ef^2B^2$ | W | 叠片 |
| 机械损耗 | $P_{fw}=k_{fw}n^3$ | W | 风摩 |
| 杂散损耗 | $P_{stray}=\left(0.005\text{–}0.025\right)P_{in}$ | W | 经验 |
| 总损耗 | $P_{loss}=P_{cu}+P_{fe}+P_{fw}+P_{stray}$ | W | 稳态 |
| 效率 | $\eta=\dfrac{P_{out}}{P_{in}}\times100\%$ | % | 直接法 |

铜耗随温度上升。75 °C 时铜电阻比 20 °C 高约 21%。

### 20-E.2 热网络

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 热阻 | $R_{th}=\dfrac{\Delta\vartheta}{P_{loss}}$ | K/W | 稳态 |
| 温升 | $\Delta\vartheta=P_{loss}R_{th}$ | K | 稳态 |
| 热时间常数 | $\tau_{th}=R_{th}C_{th}$ | s | 一阶 |
| 瞬态温升 | $\Delta\vartheta\left(t\right)=\Delta\vartheta_\infty\left(1-e^{-t/\tau_{th}}\right)$ | K | 一阶 |
| 对流换热 | $Q=hA\Delta\vartheta$ | W | 牛顿冷却 |
| 传导热阻 | $R_{cd}=\dfrac{l}{\lambda A}$ | K/W | 平板 |
| 辐射换热 | $Q=\varepsilon\sigma_bA\left(T_1^4-T_2^4\right)$ | W | 高温 |
| 热容 | $C_{th}=mc_p$ | J/K | 集总 |

$h$ 是对流系数，$\lambda$ 是导热系数，$\sigma_b$ 是斯特藩常数。

自然对流 $h$ 约 5–10 W/(m²·K)。强制液冷可达 2000–10000 W/(m²·K)。

### 20-E.3 冷却

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 冷却液流量 | $q_v=\dfrac{P_{loss}}{\rho c_p\Delta\vartheta}$ | m³/s | 稳态 |
| 流速 | $v=\dfrac{q_v}{A}$ | m/s | 管道 |
| 压降 | $\Delta p=f\dfrac{L}{D}\dfrac{\rho v^2}{2}$ | Pa | 达西 |
| 雷诺数 | $Re=\dfrac{\rho vD}{\mu}$ | 无量纲 | 判层流 |
| 努塞尔数 | $Nu=\dfrac{hD}{\lambda}$ | 无量纲 | 对流 |
| 热流密度 | $q''=\dfrac{P_{loss}}{A}$ | W/m² | 表面 |

$Re$ 超过 2300 进入过渡区，超过 4000 为湍流。湍流的换热强得多。

## 20-F 公式索引：机械与寿命
### 20-F.1 强度

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 离心应力 | $\sigma_\theta=\rho v^2$ | Pa | 薄环 |
| 线速度 | $v=\omega_r\dfrac{D}{2}$ | m/s | 外缘 |
| 护套预紧 | $p_c=\dfrac{\sigma_s t}{r}$ | Pa | 薄壁 |
| 磁钢离心力 | $F_c=m\omega_r^2r_c$ | N | 护套承载 |
| 轴的扭转切应力 | $\tau=\dfrac{T}{W_p}$ | Pa | 实心轴 |
| 抗扭截面系数 | $W_p=\dfrac{\pi d^3}{16}$ | m³ | 实心圆轴 |
| 轴的弯曲挠度 | $y=\dfrac{FL^3}{48EI}$ | m | 简支 |
| 过盈量 | $\delta_i=\dfrac{p\,d}{E}\left(\dfrac{1+\nu}{1-\nu}\right)$ | m | 薄壁 |

$v$ 是外缘线速度。钢的 $\rho v^2$ 在 200 m/s 时约 306 MPa。

### 20-F.2 转子动力学

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 一阶临界转速 | $n_{c1}=\dfrac{30}{\pi}\sqrt{\dfrac{k}{m}}$ | r/min | 单自由度 |
| 简支梁临界 | $n_c=\dfrac{30}{\pi}\sqrt{\dfrac{48EI}{mL^3}}$ | r/min | 均质 |
| 频率比 | $\lambda=\dfrac{n}{n_c}$ | 无量纲 | 避共振 |
| 放大因子 | $A_f=\dfrac{1}{\vert 1-\lambda^2 \vert}$ | 无量纲 | 无阻尼 |
| 不平衡量 | $U_{per}=\dfrac{9549\,G\,M}{n}$ | g·mm | ISO 1940 |
| 比不平衡度 | $e_{per}=\dfrac{G\times1000}{\omega_r}$ | μm | ISO 1940 |

刚性转子要求工作转速低于一阶临界转速的 70%。

### 20-F.3 轴承与寿命

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 基本额定寿命 | $L_{10}=\left(\dfrac{C}{P}\right)^3$ | 10⁶ r | 球轴承 |
| 小时寿命 | $L_{10h}=\dfrac{10^6}{60n}L_{10}$ | h | 恒转速 |
| 当量动载荷 | $P=XF_r+YF_a$ | N | 组合载荷 |
| 修正寿命 | $L_{nm}=a_1a_{ISO}L_{10}$ | 10⁶ r | 润滑修正 |
| 轴承特征频率 | $f_{BPFO}=\dfrac{Z}{2}f_r\left(1-\dfrac{d}{D}\cos\alpha\right)$ | Hz | 外圈 |
| 热老化寿命 | $L=L_0\,2^{-\left(\vartheta-\vartheta_0\right)/10}$ | h | Arrhenius |
| 平均无故障时间 | $\mathrm{MTBF}=\dfrac{1}{\lambda_f}$ | h | 指数分布 |

$\lambda_f$ 是失效率，单位 1/h。指数 3 对球轴承，滚子轴承取 10/3。

## 20-G 常数与单位换算

### 20-G.1 物理常数

| 常数 | 符号 | 数值 | 单位 |
| --- | --- | --- | --- |
| 真空磁导率 | $\mu_0$ | $4\pi\times10^{-7}$ | H/m |
| 真空介电常数 | $\varepsilon_0$ | $8.854\times10^{-12}$ | F/m |
| 标准重力加速度 | $g$ | 9.80665 | m/s² |
| 铜电阻率（20 °C） | $\rho_{Cu}$ | $1.724\times10^{-8}$ | Ω·m |
| 铜电阻温度系数 | $\alpha_{Cu}$ | 0.00393 | 1/K |
| 铝电阻率（20 °C） | $\rho_{Al}$ | $2.65\times10^{-8}$ | Ω·m |
| 铜密度 | $\rho_m$ | 8930 | kg/m³ |
| 铝密度 | $\rho_m$ | 2700 | kg/m³ |
| 硅钢密度 | $\rho_m$ | 7650 | kg/m³ |
| 钕铁硼密度 | $\rho_m$ | 7500 | kg/m³ |
| 铜比热 | $c_p$ | 385 | J/(kg·K) |
| 水比热 | $c_p$ | 4182 | J/(kg·K) |
| 空气比热 | $c_p$ | 1005 | J/(kg·K) |
| 空气密度（20 °C） | $\rho$ | 1.20 | kg/m³ |
| 空气导热系数 | $\lambda$ | 0.026 | W/(m·K) |
| 斯特藩常数 | $\sigma_b$ | $5.67\times10^{-8}$ | W/(m²·K⁴) |

数值按 CODATA 与常用工程手册。温度变化时电阻率与密度都要修正。

### 20-G.2 单位换算

| 换算 | 关系 |
| --- | --- |
| 转速 | $1\ \mathrm{r/min}=0.10472\ \mathrm{rad/s}$ |
| 转速 | $1\ \mathrm{rad/s}=9.5493\ \mathrm{r/min}$ |
| 功率 | $1\ \mathrm{hp}=0.7457\ \mathrm{kW}$ |
| 功率 | $1\ \mathrm{kW}=1.341\ \mathrm{hp}$ |
| 转矩 | $1\ \mathrm{kgf\cdot m}=9.80665\ \mathrm{N\cdot m}$ |
| 力 | $1\ \mathrm{kgf}=9.80665\ \mathrm{N}$ |
| 磁密 | $1\ \mathrm{T}=10^4\ \mathrm{Gs}$ |
| 磁通 | $1\ \mathrm{Wb}=10^8\ \mathrm{Mx}$ |
| 磁场强度 | $1\ \mathrm{Oe}=79.577\ \mathrm{A/m}$ |
| 能量 | $1\ \mathrm{kWh}=3.6\times10^6\ \mathrm{J}$ |
| 角度 | $1\ \mathrm{rad}=57.2958^\circ$ |
| 长度 | $1\ \mathrm{in}=25.4\ \mathrm{mm}$ |
| 长度 | $1\ \mathrm{mil}=0.0254\ \mathrm{mm}$ |
| 质量 | $1\ \mathrm{lb}=0.4536\ \mathrm{kg}$ |
| 压力 | $1\ \mathrm{psi}=6.895\ \mathrm{kPa}$ |
| 热流 | $1\ \mathrm{BTU/h}=0.2931\ \mathrm{W}$ |
| 温度 | $0\ ^\circ\mathrm{C}=273.15\ \mathrm{K}$ |

磁场强度用 Oe 时注意：$1\ \mathrm{Oe}=1000/(4\pi)\ \mathrm{A/m}$，约 79.577。

### 20-G.3 常用工程系数

| 场景 | 系数 | 说明 |
| --- | --- | --- |
| 正弦电势 | 4.44 | 每相有效值 |
| 方波电势 | 4.00 | 波形因数不同 |
| 三相整流 | 1.35 | 母线电压估算 |
| 空载整流 | 1.414 | 电容滤波 |
| SVPWM 线性区 | $1/\sqrt3$ | 相电压峰值 |
| SPWM 线性区 | 0.5 | 相电压峰值 |
| 幅值不变 Park | 3/2 | 转矩公式 |
| 转矩换算 | 9550 | kW、r/min 到 N·m |
| 反电势到转矩 | 16.54 | $k_e$ 到 $k_t$ |
| 转速换算 | 0.10472 | r/min 到 rad/s |
| 线电压 | $\sqrt3$ | 星形接法 |
| 铜温度常数 | 235 | 电阻法测温 |

系数不是魔法数字。每一个都能从定义推出来。

### 20-G.4 近似与取舍

| 近似 | 表达式 | 误差量级 | 何时可用 |
| --- | --- | --- | --- |
| 小角度正弦 | $\sin\theta\approx\theta$ | 1% 在 14° 内 | 功角小扰动 |
| 小角度余弦 | $\cos\theta\approx1-\theta^2/2$ | 1% 在 14° 内 | 同上 |
| 转差近似 | $1-s\approx1$ | 3% 在 $s=0.03$ | 效率粗估 |
| 大数相除 | $\dfrac{1}{1+x}\approx1-x$ | 1% 在 $x=0.1$ | 温升修正 |
| 磁阻忽略饱和 | $B=\mu H$ | 大 | 仅线性段 |
| 指数一阶 | $1-e^{-t/\tau}\approx t/\tau$ | 5% 在 $t=\tau/10$ | 短时温升 |
| 平方根展开 | $\sqrt{1+x}\approx1+x/2$ | 1% 在 $x=0.1$ | 阻抗近似 |

每一条近似都有适用边界。越界后误差按二次方增长，不是线性增长。

近似只用于手算与趋势判断。定稿的数字要回到精确公式。

### 20-G.5 温标与单位前缀

| 前缀 | 符号 | 倍数 | 例子 |
| --- | --- | --- | --- |
| 吉 | G | $10^9$ | GW |
| 兆 | M | $10^6$ | MΩ、MW |
| 千 | k | $10^3$ | kW、kN |
| 毫 | m | $10^{-3}$ | mm、mH |
| 微 | μ | $10^{-6}$ | μF、μm |
| 纳 | n | $10^{-9}$ | nF |
| 皮 | p | $10^{-12}$ | pF |

工程上最容易错的是毫与兆。mΩ 与 MΩ 只差一个字母，数值差 $10^9$。

温度用摄氏度时，温差与开尔文数值相同。温升写 K，不写 °C。

## 20-H 典型量级表

### 20-H.1 电磁量

| 量 | 符号 | 典型范围 | 说明 |
| --- | --- | --- | --- |
| 气隙磁密 | $B_\delta$ | 0.6–1.0 T | 永磁机与异步机 |
| 齿磁密 | $B_t$ | 1.5–1.8 T | 硅钢饱和拐点 |
| 轭磁密 | $B_y$ | 1.0–1.6 T | 避免过饱和 |
| 气隙长度 | $\delta$ | 0.3–2 mm | 小功率到中功率 |
| 电负荷 | $A$ | 10–50 kA/m | 自然冷却到液冷 |
| 电流密度 | $J$ | 3–8 A/mm² | 自然冷却 |
| 电流密度（液冷） | $J$ | 10–20 A/mm² | 水套或油冷 |
| 切向应力 | $\sigma$ | 5–50 kPa | 冷却方式决定 |
| 叠压系数 | $k_{Fe}$ | 0.95–0.97 | 涂层厚度影响 |
| 槽满率 | $k_{fill}$ | 0.35–0.45 | 圆线 |
| 漏磁系数 | $\sigma_l$ | 1.05–1.20 | 表贴取小值 |

表中是量级，不是标准值。具体设计以仿真与样机为准。

### 20-H.2 性能量

| 量 | 典型范围 | 说明 |
| --- | --- | --- |
| 效率（小功率） | 75%–88% | 1 kW 以下 |
| 效率（工业） | 88%–95% | 1–100 kW |
| 效率（大功率） | 95%–98% | 100 kW 以上 |
| 功率因数（异步） | 0.70–0.92 | 随负载上升 |
| 功率因数（PMSM） | 0.90–1.00 | 可接近 1 |
| 过载倍数 | 1.6–3.0 | 伺服可达 3 倍 |
| 起动电流倍数 | 4–8 | 鼠笼直接起动 |
| 起动转矩倍数 | 1.0–2.5 | 鼠笼 |
| 转动惯量（伺服） | 0.1–10 kg·cm² | 小惯量 |
| 惯量比 | 1–10 | 伺服系统 |

表中是量级，不是标准值。能效等级按 IEC 60034-30-1 判定。

### 20-H.3 控制量

| 量 | 典型范围 | 说明 |
| --- | --- | --- |
| 开关频率（IGBT） | 4–16 kHz | 低压 |
| 开关频率（SiC） | 16–40 kHz | 高压可用 |
| 电流环带宽 | 1–2 kHz | 随采样率 |
| 速度环带宽 | 100–300 Hz | 随惯量 |
| 位置环带宽 | 20–60 Hz | 三环最外 |
| 采样周期 | 50–200 μs | 电流环 |
| 死区时间 | 1–3 μs | 低压 IGBT |
| 编码器分辨率 | 17–23 位 | 绝对式 |
| 载波比 | 100–500 | 开关频率除基频 |

带宽按 5–10 倍分离。采样率至少是带宽的 10 倍。

## 20-I 符号坑

### 20-I.1 高频冲突的七个字母

| 符号 | 含义 A | 含义 B | 区分方法 |
| --- | --- | --- | --- |
| $T$ | 电磁转矩，N·m | 温度或时间常数，°C 或 s | 看下标与单位 |
| $L$ | 电感，H | 叠片长度，m | 看单位 |
| $A$ | 面积，m² | 电负荷，A/m | 看单位 |
| $p$ | 极对数 | 功率的旧写法 | 功率通常写 $P$ |
| $s$ | 转差率 | 拉普拉斯变量 | 看是否带 $j$ |
| $q$ | 每极每相槽数 | 热流密度，W/m² | 看上下文 |
| $k$ | 绕组系数下标 | 刚度，N/m | 看下标 |

### 20-I.2 其它易混符号

| 符号 | 含义 A | 含义 B | 区分方法 |
| --- | --- | --- | --- |
| $B$ | 磁密，T | 阻尼系数，N·m·s | 看单位 |
| $J$ | 转动惯量，kg·m² | 电流密度，A/mm² | 看单位 |
| $\delta$ | 气隙长度，m | 功角，rad | 设计 vs 运行 |
| $\sigma$ | 切向应力，Pa | 漏磁系数 | 看单位 |
| $\lambda$ | 磁链，Wb | 波长或特征值 | 电机上下文是磁链 |
| $\psi$ | 磁链，Wb | 功角（少用） | 功角用 $\delta$ |
| $\Phi$ | 磁通，Wb | 功率因数角（$\varphi$） | 大小写不同 |
| $\omega_e$ | 电角速度 | 电网角频率 | 同步机两者常相等 |
| $\omega_s$ | 机械同步角速度 | 定子电角频率 | 看是否除 $p$ |
| $\omega_r$ | 机械转子角速度 | 转子电角速度 | 看是否乘 $p$ |
| $K_p$ | 比例增益 | 节距因数（$k_p$） | 大小写不同 |
| $m$ | 相数 | 质量，kg | 看单位 |
| $n$ | 转速，r/min | 谐波次数 | 看下标 |
| $f$ | 频率，Hz | 摩擦系数 | 摩擦写 $F_f$ |
| $I_f$ | 励磁电流 | 特征电流（$I_{ch}$） | 看下标 |
| $T_r$ | 转子时间常数，s | 转子温度，°C | 看单位 |
| $\beta$ | 线圈节距比 | 电流角，rad | 绕组 vs 控制 |
| $\xi$ | 凸极比 | 阻尼比（$\zeta$） | 字形不同 |

### 20-I.3 避坑写法

三条规则能消除九成歧义。

第一，凡是转矩都写下标 $T_e$，温度写 $\vartheta$ 或 $T_c$。

第二，凡是长度写下标 $L_{st}$，电感写下标 $L_d$、$L_q$、$L_s$。

第三，凡是角速度都注明机械或电，写成 $\omega_r$ 与 $\omega_e$。

```callout warn 常见错误
把 $\omega_s$ 当电角速度代入 $P=T\omega_s$，结果差了 $p$ 倍。
```

## 20-J 材料速查

### 20-J.1 电工钢

| 牌号 | 厚度 | 铁损（50 Hz，1.5 T） | 用途 |
| --- | --- | --- | --- |
| 50W600 | 0.50 mm | 6.0 W/kg | 通用工业 |
| 50W470 | 0.50 mm | 4.7 W/kg | 高效电机 |
| 50W350 | 0.50 mm | 3.5 W/kg | 高效与 EV |
| 35W300 | 0.35 mm | 3.0 W/kg | 伺服与 EV |
| 35W250 | 0.35 mm | 2.5 W/kg | 高频 |
| 20W1200 | 0.20 mm | 12 W/kg（400 Hz） | 高速与航空 |
| 27W270 | 0.27 mm | 2.7 W/kg | 高频高效 |

牌号里的数字是「厚度乘 100」与「铁损乘 100」。薄规格的测试频率可能不同。

叠压系数 0.95–0.97。涂层越厚，叠压系数越低，片间绝缘越好。

### 20-J.2 永磁

| 材料 | $B_r$ 量级 | $H_{cj}$ 量级 | 最高工作温度 | 特点 |
| --- | --- | --- | --- | --- |
| 钕铁硼 N | 1.20–1.40 T | 12–15 kOe | 80–120 °C | 磁性能高 |
| 钕铁硼 SH | 1.20–1.40 T | 17–20 kOe | 120–150 °C | 耐温提高 |
| 钕铁硼 UH | 1.20–1.40 T | 20–25 kOe | 150–180 °C | 高耐温 |
| 钕铁硼 EH | 1.15–1.35 T | 25–30 kOe | 180–200 °C | 高牌号 |
| 钐钴 | 0.90–1.10 T | 15–25 kOe | 250–300 °C | 耐高温 |
| 铁氧体 | 0.30–0.45 T | 3–5 kOe | 100–250 °C | 便宜 |
| 铝镍钴 | 0.60–1.30 T | 0.5–2.0 kOe | 400–500 °C | 耐温极高 |

钕铁硼的 $B_r$ 温度系数约 −0.11%/K，$H_{cj}$ 约 −0.55%/K。

选型先看工作温度与退磁风险，再看 $B_r$。

### 20-J.3 铜与绝缘

| 材料 | 关键参数 | 说明 |
| --- | --- | --- |
| 电解铜 | 电导率 58 MS/m | 绕组 |
| 漆包线 PEW | 155 级 | 通用 |
| 漆包线 EIW | 180 级 | 耐热 |
| 漆包线 AIW | 200 级 | 自粘或耐冷媒 |
| 槽绝缘 Nomex | 220 级 | 厚 0.18–0.35 mm |
| 槽绝缘 PET | 130 级 | 低成本 |
| 浸漆环氧 | 180 级 | 固定与导热 |
| 绝缘等级 B | 130 °C | 温升限 80 K |
| 绝缘等级 F | 155 °C | 温升限 105 K |
| 绝缘等级 H | 180 °C | 温升限 125 K |

绝缘等级按 IEC 60085。温升限值按电阻法，热点另有规定。

## 20-K 极槽配合与绕组系数

### 20-K.1 常用极槽表

| 槽数 $Z$ | 极数 $2p$ | 每极每相槽数 $q$ | 绕组系数 $k_w$ | 齿槽周期 LCM | 备注 |
| --- | --- | --- | --- | --- | --- |
| 6 | 4 | 0.50 | 0.866 | 12 | 小功率 |
| 9 | 6 | 0.50 | 0.866 | 18 | 低成本 |
| 9 | 8 | 0.375 | 0.945 | 72 | 低齿槽 |
| 12 | 8 | 0.50 | 0.866 | 24 | 通用 |
| 12 | 10 | 0.40 | 0.933 | 60 | 伺服常用 |
| 12 | 14 | 0.286 | 0.933 | 84 | 低脉动 |
| 18 | 6 | 1.00 | 1.000 | 18 | 整距 |
| 24 | 4 | 2.00 | 0.966 | 24 | 高速 |
| 24 | 8 | 1.00 | 1.000 | 24 | 通用 |
| 36 | 4 | 3.00 | 0.960 | 36 | 工业、双层 |
| 36 | 6 | 2.00 | 0.933 | 36 | 异步、5/6 节距 |
| 48 | 8 | 2.00 | 0.966 | 48 | 中功率 |

表中是量级，不是标准值。分数槽的 $q$ 用假分数表示更清楚。

### 20-K.2 分数槽的判据

三个条件同时满足才是可用配合。

条件一：$Z$ 能被 $m$ 整除，三相才对称。

条件二：$Z/(2p)$ 的约分分母不能是 3 的倍数。

条件三：单元电机的槽数必须是整数。

$$\frac{Z}{t}=\mathrm{integer},\qquad t=\mathrm{GCD}\left(Z,p\right)$$

$t$ 是单元电机数。$Z/t$ 必须是整数且能被 3 整除。

12 槽 10 极：$\mathrm{GCD}(12,5)=1$，单元电机 12 槽 10 极，可用。

9 槽 6 极：$\mathrm{GCD}(9,3)=3$，单元电机 3 槽 2 极，可用。

### 20-K.3 绕组系数的估算

分布因数按 $q$、节距因数按短距角算。

$$k_d=\frac{\sin\left(q\alpha/2\right)}{q\sin\left(\alpha/2\right)}$$

$$k_p=\sin\left(\frac{\beta\pi}{2}\right)$$

$\alpha$ 是槽距电角度，$q$ 是每极每相槽数，$\beta$ 是节距比。$\beta=1$ 为整距。

$$\alpha=\frac{2p\pi}{Z}$$

$Z$ 是槽数，$p$ 是极对数。三分之二节距的 $k_p$ 约 0.866。

## 20-L 变频器与电机匹配

### 20-L.1 母线电压与输出电压

| 供电 | 空载母线 | 额定母线 | 相电压峰值（SVPWM） |
| --- | --- | --- | --- |
| 单相 220 V | 311 V | 280–300 V | 161–173 V |
| 三相 380 V | 537 V | 500–540 V | 289–312 V |
| 三相 400 V | 565 V | 530–570 V | 306–329 V |
| 三相 480 V | 679 V | 640–680 V | 369–393 V |
| 三相 690 V | 975 V | 920–960 V | 531–554 V |

母线电压随负载跌落。选变频器时按额定母线校核，不按空载。

380 V 电机配 SVPWM 变频器，最高输出线电压约 537 V，裕量足够。

### 20-L.2 电流与过载

| 工况 | 电流倍数 | 时间 | 说明 |
| --- | --- | --- | --- |
| 连续 | 1.0 | 长期 | 按 $I_N$ 选 |
| 轻过载 | 1.2 | 60 s | 风机泵类 |
| 重过载 | 1.5 | 60 s | 通用 |
| 伺服峰值 | 2.0–3.0 | 1–3 s | 按峰值选 |
| 起动 | 4–8 | 数秒 | 直接起动 |

变频器按连续电流选，峰值能力另查。峰值电流受结温限制。

电缆长度超过 30 m 要加输出电抗器。长电缆的分布电容放大 $dv/dt$。

### 20-L.3 电缆与载波

| 项目 | 建议值 | 说明 |
| --- | --- | --- |
| 电缆长度 | 小于 30 m | 超过加电抗器 |
| 载波频率 | 4–8 kHz | 长电缆取下限 |
| 屏蔽层接地 | 两端 | 高频要两端 |
| 电机绝缘 | 耐 $dv/dt$ | 变频专用 |
| 共模滤波 | 长电缆必装 | 抑制轴电流 |

PWM 的 $dv/dt$ 可达 5–20 kV/μs。普通电机绝缘在长电缆上容易击穿。

## 20-M 标准清单

### 20-M.1 基础与试验

| 标准 | 内容 |
| --- | --- |
| IEC 60034-1 | 旋转电机额定值与性能 |
| IEC 60034-2-1 | 损耗与效率试验方法 |
| IEC 60034-5 | 防护等级与 IP 试验 |
| IEC 60034-9 | 噪声限值 |
| IEC 60034-14 | 振动测量与限值 |
| IEC 60072 | 安装尺寸与功率等级 |
| IEC 60529 | IP 防护等级分级 |
| GB 755 | 旋转电机基本技术要求 |
| GB/T 1032 | 三相异步机试验方法 |
| GB/T 22670 | 变频器供电电机试验方法 |
| IEEE 112 | 美国效率测试方法 |

### 20-M.2 安全与能效

| 标准 | 内容 |
| --- | --- |
| IEC 60034-30-1 | 效率等级 IE1–IE5 |
| IEC 60034-18 | 绝缘系统评定 |
| IEC 60085 | 绝缘耐热等级 |
| IEC 61508 | 功能安全基础标准 |
| ISO 13849 | 机械安全控制系统 |
| ISO 1940-1 | 转子动平衡等级 |
| ISO 281 | 滚动轴承额定寿命 |
| ISO 286-1 | 极限与配合 |
| UL 1004 | 美国电机安全 |
| GB 18613 | 中国电机能效限定值 |
| GB/T 2828 | 抽样检验程序 |

### 20-M.3 试验与认证补充

| 标准 | 内容 |
| --- | --- |
| IEC 60034-4 | 同步机参数测定 |
| IEC 60034-28 | 异步机等效电路参数 |
| IEC 61800-5 | 调速电气传动安全 |
| IEC 61800-3 | 调速系统 EMC |
| IEC 60204-1 | 机械电气安全 |
| IEC 60664-1 | 绝缘配合 |
| CISPR 11 | 工业设备发射限值 |
| UL 61800-5-1 | 美国调速系统安全 |

引用标准时写年份。标准之间的试验方法可能不一致，报告要注明依据哪一版。

## 20-N 术语中英对照

### 20-N.1 使用说明

表中按主题粗排，不严格分组。缩写列给出常用简称。

英文缩写首次出现时写全称。中文术语按 GB/T 2900 系列。

| 中文 | English | 缩写或备注 |
| --- | --- | --- |
| 永磁同步电机 | Permanent Magnet Synchronous Motor | PMSM |
| 无刷直流电机 | Brushless DC Motor | BLDC |
| 开关磁阻电机 | Switched Reluctance Motor | SRM |
| 同步磁阻电机 | Synchronous Reluctance Motor | SynRM |
| 双馈异步发电机 | Doubly Fed Induction Generator | DFIG |
| 鼠笼式异步电机 | Squirrel Cage Induction Motor | SCIM |
| 绕线转子异步电机 | Wound Rotor Induction Motor | WRIM |
| 直流电机 | Direct Current Motor | DCM |
| 步进电机 | Stepper Motor |  |
| 力矩电机 | Torque Motor |  |
| 直线电机 | Linear Motor |  |
| 轴向磁通电机 | Axial Flux Motor |  |
| 外转子电机 | Outer Rotor Motor |  |
| 伺服电机 | Servo Motor |  |
| 定子 | Stator |  |
| 转子 | Rotor |  |
| 绕组 | Winding |  |
| 电枢 | Armature |  |
| 匝数 | Number of Turns |  |
| 节距 | Coil Pitch |  |
| 短距 | Short Pitch |  |
| 分布绕组 | Distributed Winding |  |
| 集中绕组 | Concentrated Winding |  |
| 双层绕组 | Double Layer Winding |  |
| 绕组系数 | Winding Factor |  |
| 分布因数 | Distribution Factor |  |
| 节距因数 | Pitch Factor |  |
| 斜槽 | Skew |  |
| 每极每相槽数 | Slots per Pole per Phase |  |
| 极对数 | Pole Pair Number |  |
| 极距 | Pole Pitch |  |
| 槽距角 | Slot Angle |  |
| 相带 | Phase Belt |  |
| 槽满率 | Slot Fill Factor |  |
| 气隙 | Air Gap |  |
| 叠压系数 | Stacking Factor |  |
| 磁桥 | Magnetic Bridge |  |
| 隔磁槽 | Flux Barrier |  |
| 护套 | Retaining Sleeve |  |
| 端部绕组 | End Winding |  |
| 磁通 | Magnetic Flux |  |
| 磁链 | Flux Linkage |  |
| 磁密 | Flux Density |  |
| 磁场强度 | Magnetic Field Strength |  |
| 磁导率 | Permeability |  |
| 磁阻 | Reluctance |  |
| 磁动势 | Magnetomotive Force | MMF |
| 矫顽力 | Coercivity |  |
| 剩磁 | Remanence |  |
| 内禀曲线 | Intrinsic Curve |  |
| 退磁 | Demagnetization |  |
| 工作点 | Operating Point |  |
| 磁滞损耗 | Hysteresis Loss |  |
| 涡流损耗 | Eddy Current Loss |  |
| 铁耗 | Iron Loss |  |
| 杂散损耗 | Stray Load Loss |  |
| 电工钢 | Electrical Steel |  |
| 硅钢 | Silicon Steel |  |
| 永磁体 | Permanent Magnet |  |
| 钕铁硼 | Neodymium Iron Boron | NdFeB |
| 钐钴 | Samarium Cobalt | SmCo |
| 铁氧体 | Ferrite |  |
| 磁致伸缩 | Magnetostriction |  |
| 电磁转矩 | Electromagnetic Torque |  |
| 齿槽转矩 | Cogging Torque |  |
| 转矩脉动 | Torque Ripple |  |
| 反电势 | Back Electromotive Force | Back EMF |
| 同步转速 | Synchronous Speed |  |
| 转差率 | Slip |  |
| 临界转差 | Critical Slip |  |
| 最大转矩 | Breakdown Torque |  |
| 起动转矩 | Starting Torque |  |
| 过载能力 | Overload Capability |  |
| 功角 | Load Angle |  |
| 电枢反应 | Armature Reaction |  |
| 直轴 | Direct Axis | d 轴 |
| 交轴 | Quadrature Axis | q 轴 |
| 凸极比 | Saliency Ratio |  |
| 弱磁 | Field Weakening |  |
| 基速 | Base Speed |  |
| 恒功率区 | Constant Power Region |  |
| 效率 Map | Efficiency Map |  |
| 功率因数 | Power Factor | PF |
| 电负荷 | Electric Loading |  |
| 磁负荷 | Magnetic Loading |  |
| 切向应力 | Shear Stress |  |
| 惯量匹配 | Inertia Matching |  |
| 磁场定向控制 | Field Oriented Control | FOC |
| 直接转矩控制 | Direct Torque Control | DTC |
| 空间矢量调制 | Space Vector Pulse Width Modulation | SVPWM |
| 正弦脉宽调制 | Sinusoidal Pulse Width Modulation | SPWM |
| 最大转矩电流比 | Maximum Torque per Ampere | MTPA |
| 最大转矩电压比 | Maximum Torque per Voltage | MTPV |
| 电流环 | Current Loop |  |
| 速度环 | Speed Loop |  |
| 位置环 | Position Loop |  |
| 前馈 | Feedforward |  |
| 解耦 | Decoupling |  |
| 观测器 | Observer |  |
| 锁相环 | Phase Locked Loop | PLL |
| 扩展卡尔曼滤波 | Extended Kalman Filter | EKF |
| 模型参考自适应 | Model Reference Adaptive System | MRAS |
| 滑模观测器 | Sliding Mode Observer | SMO |
| 模型预测控制 | Model Predictive Control | MPC |
| 无差拍控制 | Deadbeat Control |  |
| 死区 | Dead Time |  |
| 调制比 | Modulation Index |  |
| 过调制 | Overmodulation |  |
| 载波频率 | Carrier Frequency |  |
| 电流纹波 | Current Ripple |  |
| 共模电压 | Common Mode Voltage |  |
| 轴承电流 | Bearing Current |  |
| 高频注入 | High Frequency Injection |  |
| 编码器 | Encoder |  |
| 旋转变压器 | Resolver |  |
| 霍尔传感器 | Hall Sensor |  |
| 分流器 | Shunt Resistor |  |
| 隔离放大器 | Isolation Amplifier |  |
| 功能安全 | Functional Safety |  |
| 安全转矩关断 | Safe Torque Off | STO |
| 电磁兼容 | Electromagnetic Compatibility | EMC |
| 传导发射 | Conducted Emission |  |
| 辐射发射 | Radiated Emission |  |
| 屏蔽 | Shield |  |
| 接地 | Grounding |  |
| 型式试验 | Type Test |  |
| 例行试验 | Routine Test |  |
| 温升 | Temperature Rise |  |
| 绝缘电阻 | Insulation Resistance | IR |
| 极化指数 | Polarization Index | PI |
| 耐压试验 | Withstand Voltage Test |  |
| 测功机 | Dynamometer |  |
| 功率分析仪 | Power Analyzer |  |
| 电流特征分析 | Motor Current Signature Analysis | MCSA |
| 包络谱 | Envelope Spectrum |  |
| 故障树 | Fault Tree | FTA |
| 失效模式与影响分析 | Failure Mode and Effects Analysis | FMEA |
| 状态基维护 | Condition Based Maintenance | CBM |
| 平均无故障时间 | Mean Time Between Failures | MTBF |
| 物料清单 | Bill of Materials | BOM |
| 一次性工程费 | Non-Recurring Engineering | NRE |
| 全生命周期成本 | Life Cycle Cost | LCC |
| 最小起订量 | Minimum Order Quantity | MOQ |
| 统计过程控制 | Statistical Process Control | SPC |
| 过程能力指数 | Process Capability Index | CPK |
| 进料检验 | Incoming Quality Control | IQC |

术语表共 146 行。同一英文在不同厂家有不同译法，以标准为准。

## 20-O 学习路径与 30 天计划

### 20-O.1 依赖树

```tree
电机知识库
  基础层
    数学与电磁场
    磁路与材料
  本体层
    电机总论
    同步与异步
  控制层
    功率电子
    FOC 与无感
  工程层
    热与机械
    设计与成本
```

顺序原则：先本体，后控制；先能量，后信号；先公式，后参数。

### 20-O.2 30 天计划

| 周 | 主题 | 产出 |
| --- | --- | --- |
| 第 1 周 | 磁路、能量法、三相坐标 | 手算气隙磁密与转矩 |
| 第 2 周 | 同步机与异步机 | 画 T-s 曲线与功角曲线 |
| 第 3 周 | 功率电子与控制 | 画 FOC 信号链、整定电流环 |
| 第 4 周 | 反电势、设计、测试 | 做一个 10 kW 算例 |

### 20-O.3 每日节奏

30 分钟读公式与推导。30 分钟做一道算例。

30 分钟看一台实机或一段波形。10 分钟写三条笔记。

笔记要写数字与单位，不写形容词。

## 20-P 十个速算公式

### 20-P.1 心算口诀

1. 转矩：$T\approx9.55P/n$，kW 与 r/min 直出 N·m。
2. 同步转速：50 Hz 两极 3000 r/min，四极 1500 r/min。
3. 每 kW 约 1.34 hp，每 hp 约 0.75 kW。
4. 法向磁应力：1 T 约 398 kPa，0.9 T 约 322 kPa。
5. 铜耗：每相 $I^2R$，三相乘 3。
6. 温升：损耗乘热阻，量级 1–3 K/W。
7. 母线：380 V 整流得 537 V，带载约 510 V。
8. SVPWM：相电压峰值是母线的 0.577 倍。
9. 电流环带宽：$K_p/L$，单位 rad/s。
10. 轴承寿命：载荷减半，寿命乘 8。

### 20-P.2 校验清单

估算完做四项校验：电流密度 3–20 A/mm²，切向应力 5–50 kPa，效率 75%–98%，功率因数 0.7–1.0。

四项都落在区间，结果大致可信。任何一项越界，先查单位。

### 20-P.3 三个对照数

这三对数用来快速判断量级是否离谱。

第一对：1 kW、3000 r/min 对应 3.18 N·m。转矩与功率成正比，与转速成反比。

第二对：10 kW、50 Hz 四极异步机的额定转矩约 66 N·m，机座号约 160。

第三对：1 m² 的散热面自然对流约耗散 500 W，温升 50 K 时对应热阻 0.1 K/W。

记住三对，估完随手对照，能挡掉大部分数量级错误。

## 20-Q 公式索引：测量与诊断

### 20-Q.1 参数测量

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 堵转阻抗 | $Z_k=\dfrac{U_k}{\sqrt3 I_k}$ | Ω | 星形、三相平衡 |
| 堵转电阻 | $R_k=\dfrac{P_k}{3I_k^2}$ | Ω | 三相总功率 |
| 堵转电抗 | $X_k=\sqrt{Z_k^2-R_k^2}$ | Ω | 忽略励磁 |
| 转子折算电阻 | $R_r'=R_k-R_s$ | Ω | 直流电阻已知 |
| 温升（电阻法） | $\vartheta_2=\dfrac{R_2}{R_1}\left(235+\vartheta_1\right)-235$ | °C | 铜绕组 |
| 温升 | $\Delta\vartheta=\vartheta_2-\vartheta_a$ | K | 稳态 |
| 反电势系数 | $k_e=\dfrac{E_{LL}}{n}$ | V·min/r | 正弦反电势 |
| 转矩常数 | $k_t=16.54\,k_e$ | N·m/A | 星形、同相 |
| 永磁磁链 | $\psi_f=\dfrac{\sqrt2E_{ph}}{\omega_e}$ | Wb | 基波 |
| 齿槽周期 | $N_{cog}=\mathrm{LCM}\left(Z,2p\right)$ | 每转 | 整数槽 |
| 惯量（减速法） | $J=\dfrac{T_{loss}}{-\mathrm{d}\omega_r/\mathrm{d}t}$ | kg·m² | 制动转矩恒定 |

$U_k$、$I_k$ 是堵转线电压与线电流，$P_k$ 是三相总功率，$R_s$ 是定子每相直流电阻。

### 20-Q.2 故障诊断

| 名称 | 公式 | 结果单位 | 适用条件 |
| --- | --- | --- | --- |
| 断条边频 | $f_{sb}=\left(1\pm2s\right)f$ | Hz | 稳态 |
| 偏心边频 | $f_{ec}=f\pm f_r$ | Hz | 静态偏心 |
| 轴承外圈频率 | $f_{BPFO}=\dfrac{Z}{2}f_r\left(1-\dfrac{d}{D}\cos\alpha\right)$ | Hz | 滚动轴承 |
| 轴承内圈频率 | $f_{BPFI}=\dfrac{Z}{2}f_r\left(1+\dfrac{d}{D}\cos\alpha\right)$ | Hz | 滚动轴承 |
| 包络解调 | $e_{env}=\vert \mathrm{Hilbert}\left(x\right) \vert$ | V | 高频共振 |
| 极化指数 | $\mathrm{PI}=\dfrac{R_{10\min}}{R_{1\min}}$ | 无量纲 | 绝缘受潮 |
| 吸收比 | $\mathrm{DAR}=\dfrac{R_{60s}}{R_{15s}}$ | 无量纲 | 绝缘受潮 |
| 剩余寿命 | $L=L_0\,2^{-\left(\vartheta-\vartheta_0\right)/10}$ | h | 热老化 |

边频间距是 $2sf$。转差 2.67% 时，50 Hz 电机的边频间距只有 2.67 Hz，需要 4 s 以上的采样数据。

## 20-R 铭牌读法与估算实例

### 20-R.1 铭牌上的十项

以一台 11 kW 异步机为例。铭牌只给十个数字，能推出大半运行信息。

| 铭牌项 | 数值 | 含义 |
| --- | --- | --- |
| $P_N$ | 11 kW | 额定输出功率 |
| $U_N$ | 380 V | 额定线电压 |
| $I_N$ | 21.5 A | 额定线电流 |
| $f_N$ | 50 Hz | 额定频率 |
| $n_N$ | 1460 r/min | 额定转速 |
| $\cos\varphi$ | 0.84 | 额定功率因数 |
| $\eta$ | 89% | 额定效率 |
| 接法 | Y | 定子绕组接法 |
| IP55 | 防护等级 | 防尘防水 |
| F 级 | 绝缘等级 | 允许温升 |

### 20-R.2 从铭牌算四件事

第一步算同步转速与转差。4 极机 $p=2$：

$$n_s=\frac{60f_N}{p}=\frac{60\times50}{2}=1500\ \mathrm{r/min}$$

$$s_N=\frac{1500-1460}{1500}=0.0267$$

第二步算额定转矩：

$$T_N=9550\frac{P_N}{n_N}=9550\frac{11}{1460}=71.9\ \mathrm{N\cdot m}$$

第三步算气隙功率与转子铜耗：

$$P_\delta=\frac{P_m}{1-s_N}=\frac{11}{0.9733}=11.30\ \mathrm{kW}$$

$$P_{cu,r}=s_NP_\delta=0.0267\times11.30=0.302\ \mathrm{kW}$$

第四步算转子频率：

$$f_r=s_Nf_N=0.0267\times50=1.33\ \mathrm{Hz}$$

额定点转差只有 2.67%，转子铜耗约 0.3 kW，转子频率 1.33 Hz。这就是异步机额定点效率高的原因。

### 20-R.3 从转矩反推尺寸

需求 10 kW、3000 r/min。先算转矩：

$$T=9550\frac{10}{3000}=31.8\ \mathrm{N\cdot m}$$

取 $D=L=0.10$ m，切向应力 $\sigma=20$ kPa，代入输出方程：

$$T=\frac{\pi}{2}D^2L\sigma=\frac{\pi}{2}\times0.01\times0.10\times20000=31.4\ \mathrm{N\cdot m}$$

结果与需求相差 1.3%，尺寸假设合理。

再算电频率，取 8 极、$p=4$：

$$f=\frac{pn}{60}=\frac{4\times3000}{60}=200\ \mathrm{Hz}$$

200 Hz 在 IGBT 变频器的常规范围内。若升到 12 极，频率 300 Hz，开关损耗与铁耗都要重算。

### 20-R.4 反向校验：从母线推基速

一台 380 V 供电的 PMSM，极对数 $p=4$，$\psi_f=0.075$ Wb，$L_q=1.2$ mH，额定电流 21 A。母线 537 V，相电压峰值上限取 310 V。

$$U_{max}=\frac{310}{\sqrt2}=219\ \mathrm{V}$$

基速按电压极限求解：

$$\omega_b=\frac{U_{max}}{\sqrt{\psi_f^2+\left(L_qI_{max}\right)^2}}=\frac{219}{\sqrt{0.075^2+\left(0.0012\times21\right)^2}}=\frac{219}{0.0791}=2768\ \mathrm{rad/s}$$

换算成转速：

$$n_b=\frac{60\omega_b}{2\pi p}=\frac{60\times2768}{2\pi\times4}=6608\ \mathrm{r/min}$$

若额定转速 3000 r/min，基速是它的 2.2 倍，恒转矩区覆盖足够。若额定 6000 r/min，基速只比额定高 10%，弱磁区几乎没有余量。

### 20-R.5 估算的三条边界

第一条：切向应力 20 kPa 对应液冷。改成自然冷却，同样尺寸只能出 8–10 N·m。

第二条：输出方程不含饱和。齿磁密超过 1.8 T 时实际转矩低于计算值。

第三条：这是电磁尺寸，不含端部与机座。整机重量约为铁芯的 2–3 倍。

## 20-S 常见错误 30 条

### 20-S.1 清单

| 序号 | 错误 | 后果 |
| --- | --- | --- |
| 1 | 转速用 r/min 直接乘转矩 | 功率差 9.55 倍 |
| 2 | 线电压当相电压代入 | 结果差 $\sqrt3$ 倍 |
| 3 | 幅值不变变换漏掉 $3/2$ | 转矩差 1.5 倍 |
| 4 | 极对数当极数用 | 转速差 2 倍 |
| 5 | 电角度与机械角度混用 | 角度差 $p$ 倍 |
| 6 | 电感用 mH 代入 H 的公式 | 结果差 1000 倍 |
| 7 | 气隙用 mm 代入 m 的公式 | 磁阻差 1000 倍 |
| 8 | 铜耗按线电流算 | 结果偏大 $\sqrt3$ 倍 |
| 9 | 铁耗公式里 $B$ 用峰值又乘 2 | 损耗偏大数倍 |
| 10 | 效率按输入除输出 | 效率大于 100% |
| 11 | 温升当绝对温度 | 绝缘等级判错 |
| 12 | 电阻法常数用 228 算铜 | 温度偏低约 1 K |
| 13 | 堵转试验超过 10 s | 绕组过热受损 |
| 14 | 绝缘电阻用万用表测 | 读数无意义 |
| 15 | 耐压试验反复加压 | 绝缘累积损伤 |
| 16 | 齿槽转矩在额定转速测 | 峰值被滤波削平 |
| 17 | 反电势用有效值代基波 | 磁链偏高 2%–5% |
| 18 | 退磁只在冷态判定 | 漏判热态退磁 |
| 19 | 三相电阻只测一相 | 漏判匝间短路 |
| 20 | 振动只看总有效值 | 定位不到故障源 |
| 21 | 轴承故障只看时域 | 早期损伤漏判 |
| 22 | 动平衡只做单面 | 残余不平衡偏大 |
| 23 | 临界转速按刚体估 | 柔性转子失稳 |
| 24 | 离心应力忘乘密度 | 量纲错 |
| 25 | 轴承寿命指数用 3 算滚子 | 寿命偏大 |
| 26 | 热阻链串并联搞反 | 温升偏小 |
| 27 | 冷却流量按平均温差算 | 流量偏小 |
| 28 | 变频器按峰值电流选 | 成本偏高 |
| 29 | 长电缆不加电抗器 | 绝缘击穿 |
| 30 | 标准不写年份 | 版本对不上 |

### 20-S.2 三条通用排查

单位先查，量纲再查，数量级最后查。

三项都过还不对，回查公式的适用条件。

多数错误不在算术，在约定。

## 20-T 自检

### 20-T.1 二十问

| 问题 | 一句话答案 |
| --- | --- |
| 转矩公式为什么带 $3/2$？ | 幅值不变变换的定义 |
| 9550 从哪来？ | $60\times1000/(2\pi)$ |
| 4.44 从哪来？ | $2\pi/\sqrt2$ |
| 1.35 从哪来？ | 三相整流的平均值系数 |
| 同步转速与极对数的关系？ | $n_s=60f/p$ |
| 转差率的定义？ | $(n_s-n)/n_s$ |
| 为什么异步机必须有转差？ | 无相对运动就无感应电流 |
| 最大转矩与转子电阻有关吗？ | 无关，只改出现位置 |
| 凸极机的磁阻转矩从哪来？ | $L_d$ 与 $L_q$ 不等 |
| 弱磁为什么注负 $i_d$？ | 抵消永磁磁链 |
| MTPA 在表贴机上是什么？ | $i_d=0$ |
| 基速由什么决定？ | 母线电压与磁链 |
| 电流环带宽怎么估？ | $K_p/L$ |
| 三环带宽怎么分离？ | 5–10 倍 |
| SVPWM 比 SPWM 高多少？ | 15.5% |
| 死区误差与什么成正比？ | 死区时间乘开关频率 |
| 铜耗与温度的关系？ | 温度升，电阻升，铜耗升 |
| 热时间常数是什么？ | 热阻乘热容 |
| 轴承寿命与载荷的关系？ | 三次方反比 |
| 绝缘寿命与温度的关系？ | 每升 10 K 减半 |

### 20-T.2 收口

本体决定能不能调，策略决定怎么凑转矩，环决定谁管谁。

设计决定边界，成本决定能不能落地，测试决定信不信。

六句话就是这座知识库的骨架。

---

[← 上一卷](19-test-fault.html) · [返回总览](index.html)
