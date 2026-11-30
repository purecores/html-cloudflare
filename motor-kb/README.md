# 电机知识库 · 20 卷扩展版

## 结构

```
motor-kb/
├── index.html            总览（20 卷导航、依赖图、学习路径）
├── 01-math-em.html       第 1 卷 · 数学与电磁场基础
├── 02-magnetic-circuit.html
├── ...
├── 20-reference.html     第 20 卷 · 速查手册
├── src/                  源文件（Markdown + am 扩展语法）
└── legacy/               拆分前旧版 7 卷（仅留档）
```

## 卷目录

| 卷 | 文件 | 主题 |
| --- | --- | --- |
| 1 | 01-math-em | 数学与电磁场基础 |
| 2 | 02-magnetic-circuit | 磁路、磁材料与能量法 |
| 3 | 03-three-phase | 三相系统、坐标变换与标幺值 |
| 4 | 04-machines | 电机本体总论：分类、绕组与转矩机理 |
| 5 | 05-synchronous | 同步电机：功角、电枢反应与运行特性 |
| 6 | 06-pmsm | 永磁同步电机与无刷直流 |
| 7 | 07-induction | 异步电机与双馈 |
| 8 | 08-dc-special | 直流、磁阻与特种电机 |
| 9 | 09-power-electronics | 功率电子、逆变器与调制 |
| 10 | 10-control-theory | 控制理论前置与数字控制 |
| 11 | 11-foc-sensorless | 磁场定向控制、DTC 与无传感器 |
| 12 | 12-waveform-nvh | 反电势、谐波、转矩脉动与 NVH |
| 13 | 13-thermal | 损耗、发热、冷却与绝缘 |
| 14 | 14-design | 电磁设计方法与完整算例 |
| 15 | 15-mechanical | 机械结构、转子动力学与轴承 |
| 16 | 16-sensing-drive | 传感、驱动系统、EMC 与功能安全 |
| 17 | 17-applications | 应用、选型、标准与能效 |
| 18 | 18-manufacturing-cost | 制造、成本与供应链 |
| 19 | 19-test-fault | 测试、故障诊断与维护 |
| 20 | 20-reference | 速查手册 |

## 符号规则

公式字母跨卷统一。三条硬规则：

| 不用 | 用 | 原因 |
| --- | --- | --- |
| `W` 表示能量 | `W_m`（磁能）、`P_a`（声功率） | `W` 是瓦特单位 |
| `T` 表示温度 | `T_m`、`Θ`、`ϑ` | `T` 是转矩或时间 |
| `L` 表示电感或长度不加下标 | `L_s`、`L_d`、`L_q`；叠长 `L` 带单位 | 同卷内有两种含义 |

每卷开头有本卷符号表，[符号总表](symbols.html)是全库索引：每个字母的主含义、单位、出现卷与冲突。

## 编号规则

全库章节统一用「卷号-字母」编号，避免同一个 B 节在 20 卷里混淆：

| 层级 | 写法 | 示例 |
| --- | --- | --- |
| 大节 | 卷号-字母 | `9-E` |
| 小节 | 卷号-字母.序号 | `9-E.2` |
| 算例 | 卷号-字母-例序号 | `9-E-例1` |
| 跨卷引用 | 第 N 卷 N-X 节 | 「第 9 卷 9-F 节」 |

每卷开头有本卷代号表，[代号总表](codes.html)是全库索引。

## 每卷包含什么

- 前置知识与跨卷链接
- 公式：逐符号解释、来源或推导、适用条件、常见误用
- 参数卡：定义、单位、典型值、由什么决定、影响什么
- 至少 3 个带数字的算例
- 典型值表（标明是量级而非标准）
- 至少 1 个流程图或分类树
- 常见错误提示
- 自检表：问题与一句话答案

## 重新生成 HTML

源文件在 `src/`，使用 `answer-me-with-html` 的 `am` CLI 渲染。

一键重建并校验全部 21 页（推荐）：

```bash
node tools/build.mjs     # 渲染 20 卷 + 总览，任何一页有问题就报 FAIL
node tools/check.mjs     # 结构检查：字节数、##/### 数、裸波浪号、表格竖线、公式块
node tools/check.mjs --render   # 外加渲染检查
node tools/audit.mjs     # 成品页检查：<del>、残留 $…$、未解析 TeX、坏矩阵
node tools/links.mjs     # 跨卷链接检查
```

单卷渲染：

```bash
node "C:/Users/33492/.claude/skills/magpie-skills/.skills/answer-me-with-html/scripts/am.mjs" \
  render "src/06-pmsm.md" --no-open -o "06-pmsm.html"
```

## 写作约定（改稿必读）

1. 范围用短横线：`5–15 kPa`，不要写 `5~15 kPa`。渲染器把成对的 `~` 当删除线，整段会被划掉。
2. 多行公式的 `$$` 必须独占一行；矩阵每行一个物理行，行内用 `\\` 分隔。写成 `$$ \begin{bmatrix}…` 单行会原样输出。
3. **标题里不要放数学**。`## C 参数：$\psi_f$…` 这类 `##` 标题不会被排版，会以 `$\psi_f$` 原样出现在面板标题和目录栏。符号写进正文。
4. 不写 HTML 标签；不用 `\ref`、`\label`。
5. 表格里的绝对值写 `\vert x \vert`，不要写 `|x|`。
6. 全库统一幅值不变 Park 变换，转矩公式带 $3/2$。

完整规范见 `tools/WRITING-SPEC.md`，其中第 4 节「排版红线」列出全部已知渲染坑。

## 旧版

`legacy/` 保存拆分前的 7 卷，仅供对照。完整旧库备份在
`D:/Code/Share/Motor1/motor-kb.backup-20261129-1332`。
