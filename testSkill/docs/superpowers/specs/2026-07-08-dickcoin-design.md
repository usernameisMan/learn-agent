# Spec: DickCoin Official Website (Cyberpunk Glitch Edition)

## Project Overview

- **Project Name**: DickCoin (迪克币) Official Website
- **Register**: brand (marketing, landing, campaign)
- **Style Concept**: 赛博朋克故障骇客终端 (Dystopian Hack Terminal)
- **Primary Objective**: 建立具有极高视觉冲击力、幽默感与科技反叛感的 Memecoin 单页官网，通过首屏巨大的 3D 旋转金币组件吸引 Web3 玩家与投机者的关注。

---

## Target Audience & Intent

- **Users**: 模因币玩家、加密社群投机者、先锋潮流玩家、极客以及数字游民。
- **Core Action**: 促使用户连接钱包（模拟）并参与兑换（Swap），或者跳转到 Dex 进行交易。
- **Aesthetic Tone**: 混乱中带有秩序，前卫的故障艺术与强烈冷酷的霓虹感（青/品红/红）。

---

## Technology Stack

- **Markup**: Semantic HTML5 (`index.html`)
- **Styling**: Vanilla CSS3 (`index.css`)
- **Interactive Logic**: Native Vanilla JavaScript (`main.js`)
- **3D Graphics Engine**: Three.js via CDN (`coin-3d.js`)
- **Fonts**: 等宽字体 (Monospace / Courier New) 与先锋无衬线字体 (Syne / Outfit) 混排。

---

## Detailed Section Specification

### 1. Hero Section (首屏 - 骇客系统控制台)
- **Left Column (60% width)**:
  - 动态系统时间显示与“DICK COIN SYSTEM OVERRIDE”红蓝闪烁标题。
  - 模拟打字机动画展示代币核心口号。
  - 故障风格的行动按钮：“BUY $DICK”（青色发光）与“READ LOGS (WHITE PAPER)”（红色发光）。
- **Right Column (40% width)**:
  - **核心组件**：全屏高度 3D 金币渲染画布（`<canvas id="coin-canvas">`）。
  - 金币下方有动态滚动的数字 Ticker，随机向上跳动模拟币价。

### 2. About Section (起源故事 - 系统警告日志)
- 边框采用 `border: 1px solid oklch(68% 0.28 335)`（品红发光）并使用 `box-shadow` 形成虚影。
- 文本内容展示迪克币由太空废土骇客发掘的趣味起源，文字排版使用 `line-height: 1.6` 和 `text-wrap: pretty`。

### 3. Tokenomics Section (代币经济学 - 核心配置)
- 分配方案以 3D 骇客雷达图或动态条形图表现：
  - **总供应量**: 1,000,000,000 $DICK
  - **流动性池 (LP)**: 90% (Permanently Burned)
  - **社区空投**: 10%
  - **交易税率**: 0% Tax (No dev allocations, pure community)
- 鼠标悬停在各条目上时，对应的参数数值会出现 RGB 分裂抖动（Glitch jitter）。

### 4. How to Buy Section (购买指南 - 节点接入)
- 4个纵向或横向的接入点节点（Node 01, Node 02...）。
- 点击特定节点会展开对应的终端输出内容：
  1. `[INSTALL WALLET]` - 下载并安装 Web3 钱包。
  2. `[DEPOSIT CURRENCY]` - 往钱包中充值 SOL 或 ETH。
  3. `[ACCESS SWAP]` - 访问去中心化交易所或在下方直接兑换。
  4. `[SWAP TO $DICK]` - 输入代币数量并点击 Swap。

### 5. Roadmap Section (入侵阶段 - 进度条)
- 一个纵向的入侵进度表，已达成的阶段使用绿色发光表示，未来的阶段显示为“已锁定/入侵中...”。

---

## 3D Coin Component Specifications

- **Geometry**: Three.js `CylinderGeometry(radiusTop = 2.5, radiusBottom = 2.5, height = 0.3, radialSegments = 64)`。
- **Texture**: 正反面加载专属金币纹理（包含凹凸法线贴图以反射金属微粒）。
- **Material**: `MeshStandardMaterial`
  - `metalness: 0.9` (强金属感)
  - `roughness: 0.15` (强反射率)
- **Lighting**:
  - `PointLight` (红色，位置为 `[-5, 2, 3]`, 强度 `2`)
  - `PointLight` (青色，位置为 `[5, -2, 3]`, 强度 `2`)
- **Animation Loop**:
  - 恒定沿 Y 轴以 `0.01 rad/frame` 自转。
  - 每一个 Render Tick 有 `1%` 的概率触发短暂的 Glitch：硬币坐标产生 `[-0.1, 0.1]` 的瞬时抖动、缩放比例发生瞬时形变、且材质自发光强度（emissive）瞬间飙升至 `1`，随后迅速恢复。

---

## WebGL Fallback (优雅降级)

如果 `coin-3d.js` 检测到 `THREE` 未能加载或浏览器 WebGL 无法启动，会自动清空 `<canvas>` 并插入一个 `<div class="css-coin-fallback">`：
- 该元素通过 CSS 渲染一个带阴影发光的二维硬币形状。
- 应用 CSS 原生动画 `animation: spin 3s linear infinite` 以 3D 旋转视角渲染，保证视觉风格不丢失。

---

## Verification & Constraints

- **Contrast**: 所有在深色背景上的文字对比度均需符合 WCAG AA 要求。
- **Responsiveness**: 移动端（<768px）宽度下，3D 金币画布自动收起至 `width: 300px; height: 300px;` 并与标题居中对齐，按钮改为 100% 宽度。
- **Motion Controls**: 响应 `prefers-reduced-motion`，如果系统开启了减弱动效，所有故障效果和 3D 金币的自动旋转都将完全静止。
