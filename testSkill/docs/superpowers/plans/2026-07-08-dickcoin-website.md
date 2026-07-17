# DickCoin Official Website Implementation Plan

> **面向 AI 代理的工作者：** 必需子技能：使用 superpowers:subagent-driven-development（推荐）或 superpowers:executing-plans 逐任务实现此计划。步骤使用复选框（`- [ ]`）语法来跟踪进度。

**目标：** 开发一个赛博朋克故障风的迪克币 (DickCoin) Memecoin 官网落地页，其中包含首屏巨大的 3D 旋转硬币（带 WebGL 降级 fallback 机制）、搞怪购买流程及代币经济学模块。

**架构：** 使用轻量级纯前端架构（HTML5 + CSS3 + Three.js），结合 Vitest 进行关键逻辑的 TDD 单元测试，并在无 WebGL 环下优雅降级。

**技术栈：** HTML5, Vanilla CSS3 (OKLCH), Vanilla JS (ES Modules), Three.js, Vitest, JSDOM

---

## 文件职责划分

1. **`package.json`**: 配置开发依赖，尤其是安装 Vitest 和 JSDOM 进行逻辑层面的 TDD 单元测试。
2. **`index.html`**: 主页面骨架，挂载 3D Canvas、骇客终端 UI、购买流程控制和代币数据表格。
3. **`index.css`**: 实现全局 OKLCH 赛博朋克配色系统、RGB 分裂故障字体动画、终端卡片边框发光和响应式适配。
4. **`main.js`**: 控制终端逻辑（Mock 钱包连接、数字动态跳动 ticker、购买节点折叠切换）。
5. **`coin-3d.js`**: 包含 WebGL 支持检测、Three.js 旋转硬币初始化、红色/青色双源反光着色及随机 3D 故障抖动，并在检测失败时分发 CSS 3D 降级硬币。
6. **`tests/main.test.js`**: 针对 `main.js` 内的币价涨跌逻辑与连接事件处理的测试。
7. **`tests/coin.test.js`**: 针对 WebGL 降级触发机制与 CSS fallback 节点注入的单元测试。

---

## 实现任务列表

### 任务 1：配置测试开发环境

**文件：**
- 修改：`package.json`

- [ ] **步骤 1：修改 package.json 添加依赖和测试脚本**
  使用代码修改工具，将 `package.json` 的 `"scripts"` 与 `"devDependencies"` 修改为：
  ```json
  {
    "name": "testskill",
    "version": "1.0.0",
    "description": "",
    "main": "index.js",
    "type": "module",
    "scripts": {
      "test": "vitest run"
    },
    "devDependencies": {
      "vitest": "^1.6.0",
      "jsdom": "^24.1.0"
    }
  }
  ```
- [ ] **步骤 2：安装依赖包**
  在终端中运行依赖安装。
  运行：`npm install`
  预期输出：安装完成，生成 `node_modules` 和 `package-lock.json`
- [ ] **步骤 3：进行首次空跑测试确认 vitest 正常工作**
  运行：`npm test`
  预期输出：报错 "No test files found"（表示 Vitest 已成功安装并可运行）
- [ ] **步骤 4：Commit**
  运行：
  ```bash
  git add package.json package-lock.json
  git commit -m "chore: setup vitest testing environment"
  ```

---

### 任务 2：实现 WebGL 检测与降级逻辑 (coin-3d.js)

**文件：**
- 创建：`coin-3d.js`
- 创建：`tests/coin.test.js`

- [ ] **步骤 1：编写失败的 WebGL 检测测试**
  在 `tests/coin.test.js` 中编写测试代码，利用 JSDOM 模拟 WebGL 支持情况以及降级 DOM 注入：
  ```javascript
  import { describe, it, expect, beforeEach } from 'vitest';
  import { checkWebGLAndFallback } from '../coin-3d.js';

  describe('WebGL Detection and Fallback', () => {
    beforeEach(() => {
      document.body.innerHTML = '<div id="coin-container"><canvas id="coin-canvas"></canvas></div>';
    });

    it('should inject CSS fallback element when WebGL is unsupported', () => {
      // 模拟 canvas.getContext('webgl') 返回 null 从而触发降级
      const hasWebGL = false;
      checkWebGLAndFallback(hasWebGL);

      const canvas = document.getElementById('coin-canvas');
      const fallback = document.querySelector('.css-coin-fallback');

      expect(canvas).toBeNull();
      expect(fallback).not.toBeNull();
      expect(fallback.className).toContain('css-coin-fallback');
    });
  });
  ```
- [ ] **步骤 2：运行测试验证失败**
  运行：`npm test`
  预期输出：FAIL，找不到 `coin-3d.js` 或者报错 `checkWebGLAndFallback is not a function`
- [ ] **步骤 3：编写最少实现代码让测试通过**
  在 `coin-3d.js` 中编写 `checkWebGLAndFallback` 核心逻辑：
  ```javascript
  export function checkWebGLAndFallback(hasWebGL) {
    if (!hasWebGL) {
      const canvas = document.getElementById('coin-canvas');
      const container = document.getElementById('coin-container');
      if (canvas && container) {
        canvas.remove();
        const fallbackDiv = document.createElement('div');
        fallbackDiv.className = 'css-coin-fallback';
        fallbackDiv.innerHTML = '<div class="fallback-inner">🪙 $DICK</div>';
        container.appendChild(fallbackDiv);
      }
    }
  }

  // 默认启动检测（非测试环境）
  if (typeof window !== 'undefined' && typeof process === 'undefined') {
    const canvas = document.createElement('canvas');
    const hasWebGL = !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    checkWebGLAndFallback(hasWebGL);
  }
  ```
- [ ] **步骤 4：运行测试验证通过**
  运行：`npm test`
  预期输出：PASS (`tests/coin.test.js` 通过)
- [ ] **步骤 5：Commit**
  运行：
  ```bash
  git add coin-3d.js tests/coin.test.js
  git commit -m "feat: implement WebGL fallback mechanism with TDD"
  ```

---

### 任务 3：开发钱包 Mock 与动态 Ticker 逻辑 (main.js)

**文件：**
- 创建：`main.js`
- 创建：`tests/main.test.js`

- [ ] **步骤 1：编写代币价格随机变动和状态切换的失败测试**
  在 `tests/main.test.js` 中编写如下测试逻辑：
  ```javascript
  import { describe, it, expect } from 'vitest';
  import { updateTickerPrice, handleNodeToggle } from '../main.js';

  describe('Ticker and Interaction Logic', () => {
    it('should generate fluctuating prices based on base price', () => {
      const basePrice = 0.042;
      const newPrice = updateTickerPrice(basePrice);
      expect(newPrice).toBeGreaterThan(0);
      expect(newPrice).not.toBe(basePrice);
    });

    it('should determine the correct visibility state of instructions', () => {
      const activeNodeIndex = 2;
      const mockInstructions = Array.from({ length: 4 }, (_, i) => ({
        style: { display: i === activeNodeIndex ? 'none' : 'block' }
      }));

      handleNodeToggle(activeNodeIndex, mockInstructions);

      expect(mockInstructions[activeNodeIndex].style.display).toBe('block');
      expect(mockInstructions[0].style.display).toBe('none');
    });
  });
  ```
- [ ] **步骤 2：运行测试验证失败**
  运行：`npm test`
  预期输出：FAIL，模块 `main.js` 不存在或未输出对应函数。
- [ ] **步骤 3：编写 `main.js` 最少实现代码使测试通过**
  在 `main.js` 中实现对应业务逻辑：
  ```javascript
  export function updateTickerPrice(basePrice) {
    const changePercent = (Math.random() * 10 - 5) / 100; // -5% to +5%
    return parseFloat((basePrice * (1 + changePercent)).toFixed(6));
  }

  export function handleNodeToggle(activeIndex, elements) {
    elements.forEach((el, index) => {
      if (index === activeIndex) {
        el.style.display = 'block';
      } else {
        el.style.display = 'none';
      }
    });
  }

  // 页面初始化及定时器启动代码
  if (typeof window !== 'undefined' && typeof process === 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
      const priceText = document.getElementById('price-value');
      let base = 0.04269;
      setInterval(() => {
        base = updateTickerPrice(base);
        if (priceText) priceText.textContent = `$${base}`;
      }, 2000);

      const nodes = document.querySelectorAll('.buy-node');
      const instructions = document.querySelectorAll('.node-instruction');
      nodes.forEach((node, idx) => {
        node.addEventListener('click', () => {
          handleNodeToggle(idx, instructions);
          nodes.forEach((n, i) => n.classList.toggle('active', i === idx));
        });
      });
      
      // Mock Wallet Connect
      const connectBtn = document.getElementById('connect-btn');
      if (connectBtn) {
        connectBtn.addEventListener('click', () => {
          connectBtn.textContent = 'SYS_CONNECTED: 0x9d...dick';
          connectBtn.disabled = true;
          connectBtn.style.color = 'oklch(78% 0.22 195)'; // cyan glow
        });
      }
    });
  }
  ```
- [ ] **步骤 4：运行测试验证通过**
  运行：`npm test`
  预期输出：PASS (所有测试全部通过，包括 main 和 coin 检测)
- [ ] **步骤 5：Commit**
  运行：
  ```bash
  git add main.js tests/main.test.js
  git commit -m "feat: add main logic for wallet connecting and price updates"
  ```

---

### 任务 4：编写主骨架页面与故障动画样式 (index.html & index.css)

**文件：**
- 创建：`index.html`
- 创建：`index.css`

- [ ] **步骤 1：编写页面 HTML 骨架**
  创建 `index.html`，通过 `<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>` CDN 引入 Three.js，并配置结构：
  ```html
  <!DOCTYPE html>
  <html lang="zh-CN">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DICK COIN | 迪克币先锋骇客终端</title>
    <link rel="stylesheet" href="index.css">
  </head>
  <body>
    <div class="terminal-grid-overlay"></div>
    <header class="cyber-header">
      <div class="system-time">SYS_TIME: <span id="clock">00:00:00</span></div>
      <button id="connect-btn" class="glitch-btn">[CONNECT_WALLET]</button>
    </header>

    <main class="cyber-container">
      <!-- HERO SECTION -->
      <section class="hero-section">
        <div class="hero-left">
          <h1 class="glitch-title" data-text="DICK COIN OVERRIDE">DICK COIN OVERRIDE</h1>
          <p class="hero-sub font-mono">>>> 一款拒绝虚伪、极具前卫冲击力与反叛精神的 Web3 顶级模因币。系统已成功入侵你的财务常识。</p>
          <div class="cta-group">
            <button class="action-btn buy-btn" onclick="document.getElementById('buy-guide').scrollIntoView({behavior:'smooth'})">BUY $DICK</button>
            <a href="https://example.com" target="_blank" class="action-btn log-btn">WHITE_PAPER.LOG</a>
          </div>
          <div class="ticker-box font-mono">
            <span class="ticker-label">EST_PRICE:</span>
            <span id="price-value" class="neon-text">$0.04269</span>
          </div>
        </div>
        <div class="hero-right" id="coin-container">
          <canvas id="coin-canvas"></canvas>
        </div>
      </section>

      <!-- ABOUT SECTION -->
      <section class="cyber-section log-border">
        <h2 class="section-title">01 // SECURE_ORIGIN_STORY.LOG</h2>
        <div class="log-content font-mono">
          <p>迪克币不是你的普通资产。它诞生于一千次枯燥项目的骨灰之中。我们抛弃了常规的 SaaS 浅米色、ghost-card 和侧边装饰条。它的出现本身就是为了对死板的财务设计进行全方位的反叛与越权。</p>
          <p>持币者不是韭菜，而是艺术与幽默的骇客节点。欢迎来到这场数字反乌托邦狂欢。</p>
        </div>
      </section>

      <!-- TOKENOMICS SECTION -->
      <section class="cyber-section tokenomics-section">
        <h2 class="section-title">02 // TOKENOMICS_CONFIG.CFG</h2>
        <div class="grid-table font-mono">
          <div class="grid-row header"><div>METRIC</div><div>ALLOCATION</div><div>STATUS</div></div>
          <div class="grid-row"><div>TOTAL SUPPLY</div><div>1,000,000,000 $DICK</div><div>LOCKED</div></div>
          <div class="grid-row"><div>LIQUIDITY POOL</div><div>90.00%</div><div>BURNED</div></div>
          <div class="grid-row"><div>COMMUNITY AIRDROP</div><div>10.00%</div><div>DISTRIBUTING</div></div>
          <div class="grid-row"><div>TX TRANSACTION TAX</div><div>0% TAX</div><div>FREE</div></div>
        </div>
      </section>

      <!-- HOW TO BUY SECTION -->
      <section id="buy-guide" class="cyber-section buy-section">
        <h2 class="section-title">03 // STAGE_INTRUSION_FLOW.BAT</h2>
        <div class="buy-flow-container">
          <div class="nodes-sidebar">
            <button class="buy-node active">NODE_01: WALLET</button>
            <button class="buy-node">NODE_02: ASSETS</button>
            <button class="buy-node">NODE_03: DEX</button>
            <button class="buy-node">NODE_04: SWAP</button>
          </div>
          <div class="instruction-display font-mono">
            <div class="node-instruction" style="display: block;">
              <p class="neon-blue">>>> [钱包接入]：</p>
              <p>下载并配置 MetaMask 或 Phantom 浏览器插件，创建一个去中心化钱包并保管好你的助记词。</p>
            </div>
            <div class="node-instruction" style="display: none;">
              <p class="neon-blue">>>> [资金注入]：</p>
              <p>通过交易所或跨链桥，向你的钱包中存入 SOL 或 ETH 作为购买的基础兑换资金和 Gas 费。</p>
            </div>
            <div class="node-instruction" style="display: none;">
              <p class="neon-blue">>>> [连接兑换所]：</p>
              <p>点击上方连接钱包，或访问 Raydium/Uniswap 交易所并确保连接处于安全节点。</p>
            </div>
            <div class="node-instruction" style="display: none;">
              <p class="neon-blue">>>> [执行 Swap]：</p>
              <p>输入你想要购买的数量，并将滑点设为自动，点击 Swap。恭喜，你已成功入侵 $DICK 节点！</p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <script type="module" src="coin-3d.js"></script>
    <script type="module" src="main.js"></script>
    <script>
      // 简单的时间钟逻辑
      function runClock() {
        const span = document.getElementById('clock');
        if (span) {
          const now = new Date();
          span.textContent = now.toTimeString().split(' ')[0];
        }
      }
      setInterval(runClock, 1000);
      runClock();
    </script>
  </body>
  </html>
  ```
- [ ] **步骤 2：编写样式 index.css，实现赛博朋克与故障风格**
  创建 `index.css`，定义 OKLCH 色彩变量，实现 RGB 分裂故障字动效：
  ```css
  :root {
    --bg-dark: oklch(12% 0.06 280);
    --surface-dark: oklch(18% 0.07 280);
    --ink-core: oklch(97% 0.01 280);
    --ink-muted: oklch(70% 0.04 280);
    --magenta: oklch(68% 0.28 335);
    --cyan: oklch(78% 0.22 195);
    --warning-red: oklch(65% 0.25 25);
  }

  body {
    background-color: var(--bg-dark);
    color: var(--ink-core);
    font-family: Consolas, Monaco, "Courier New", monospace;
    margin: 0;
    overflow-x: hidden;
    position: relative;
  }

  /* 赛博网格背景线效果 */
  .terminal-grid-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), 
                linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 36, 0.02), rgba(0, 0, 255, 0.06));
    background-size: 100% 4px, 6px 100%;
    z-index: 99;
    pointer-events: none;
  }

  .cyber-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
  }

  .hero-section {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 70vh;
    gap: 40px;
  }

  .hero-left {
    flex: 1.2;
  }

  .hero-right {
    flex: 0.8;
    height: 450px;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  #coin-canvas {
    width: 100%;
    height: 100%;
  }

  /* Glitch Text 故障字体效果 */
  .glitch-title {
    font-size: 3.5rem;
    font-weight: 900;
    text-transform: uppercase;
    position: relative;
    color: var(--ink-core);
    text-shadow: 0.05em 0 0 var(--magenta), -0.05em -0.025em 0 var(--cyan);
    animation: title-glitch 2.5s infinite;
  }

  .action-btn {
    background: transparent;
    border: 1px solid var(--ink-core);
    color: var(--ink-core);
    padding: 12px 24px;
    margin-right: 15px;
    font-family: inherit;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .buy-btn:hover {
    border-color: var(--cyan);
    box-shadow: 0 0 12px var(--cyan);
    color: var(--cyan);
  }

  .log-btn:hover {
    border-color: var(--magenta);
    box-shadow: 0 0 12px var(--magenta);
    color: var(--magenta);
  }

  .log-border {
    border: 1px solid var(--magenta);
    box-shadow: 0 0 10px rgba(220, 20, 100, 0.2);
    padding: 25px;
    margin-top: 40px;
  }

  /* CSS Fallback 硬币旋转样式 */
  .css-coin-fallback {
    width: 250px;
    height: 250px;
    border-radius: 50%;
    background: radial-gradient(circle, var(--magenta) 0%, var(--bg-dark) 80%);
    border: 5px solid var(--cyan);
    box-shadow: 0 0 25px var(--cyan);
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 1.5rem;
    font-weight: bold;
    animation: fallback-spin 3s linear infinite;
  }

  @keyframes fallback-spin {
    0% { transform: rotateY(0deg); }
    100% { transform: rotateY(360deg); }
  }

  @keyframes title-glitch {
    0%, 95% { text-shadow: 0.05em 0 0 var(--magenta), -0.05em -0.025em 0 var(--cyan); }
    96% { text-shadow: -0.08em -0.05em 0 var(--magenta), 0.05em 0.05em 0 var(--cyan); }
    97% { text-shadow: 0.05em 0.08em 0 var(--magenta), -0.08em -0.04em 0 var(--cyan); }
    100% { text-shadow: 0.05em 0 0 var(--magenta), -0.05em -0.025em 0 var(--cyan); }
  }

  /* 响应式适配 */
  @media (max-width: 768px) {
    .hero-section {
      flex-direction: column;
      text-align: center;
    }
    .hero-right {
      height: 300px;
      width: 300px;
    }
  }

  /* 运动减弱控制 */
  @media (prefers-reduced-motion: reduce) {
    .glitch-title { animation: none; }
    .css-coin-fallback { animation: none; }
  }
  ```
- [ ] **步骤 3：在浏览器中打开验证页面静态表现**
  由于目前还未完成 Three.js 动画，打开 `index.html` 应该能够自动触发 WebGL 降级流程，在右侧展示出二维旋转的 `css-coin-fallback` CSS 硬币。
- [ ] **步骤 4：Commit**
  运行：
  ```bash
  git add index.html index.css
  git commit -m "feat: construct html skeleton and cyberpunk styling with css fallback"
  ```

---

### 任务 5：实现 Three.js 3D 旋转硬币 (coin-3d.js)

**文件：**
- 修改：`coin-3d.js`

- [ ] **步骤 1：编写 Three.js 三维空间初始化与渲染逻辑**
  使用修改工具，在 `coin-3d.js` 底部的 `else` 区块中注入完整的 Three.js 初始化代码：
  ```javascript
  // 在 index.html 中已通过 CDN 引入了 THREE，因此可以全局获取
  if (typeof window !== 'undefined' && typeof process === 'undefined') {
    const canvas = document.createElement('canvas');
    const hasWebGL = !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    
    // 如果有 WebGL，初始化 Three.js
    if (hasWebGL) {
      document.addEventListener('DOMContentLoaded', () => {
        const container = document.getElementById('coin-container');
        const canvasEl = document.getElementById('coin-canvas');
        if (!container || !canvasEl) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
        camera.position.z = 8;

        const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, alpha: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // 创建硬币模型 (圆柱薄片)
        const geometry = new THREE.CylinderGeometry(2.2, 2.2, 0.25, 64);
        
        // 霓虹感材质
        const material = new THREE.MeshStandardMaterial({
          color: 0x221144,
          metalness: 0.9,
          roughness: 0.2,
          emissive: 0x110522
        });
        const coin = new THREE.Mesh(geometry, material);
        coin.rotation.x = Math.PI / 2; // 让硬币垂直立起
        scene.add(coin);

        // 双色红色与青色光源
        const redLight = new THREE.PointLight(0xff007f, 3, 50);
        redLight.position.set(-5, 3, 4);
        scene.add(redLight);

        const cyanLight = new THREE.PointLight(0x00ffff, 3, 50);
        cyanLight.position.set(5, -3, 4);
        scene.add(cyanLight);

        const ambient = new THREE.AmbientLight(0xffffff, 0.2);
        scene.add(ambient);

        // 减弱动效检测
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

        function animate() {
          requestAnimationFrame(animate);

          // 仅在系统未开启减弱动效时旋转和故障
          if (!mediaQuery.matches) {
            coin.rotation.z += 0.015; // 恒定沿垂直面旋转

            // 1% 故障抖动几率
            if (Math.random() < 0.01) {
              coin.position.x = (Math.random() - 0.5) * 0.15;
              coin.position.y = (Math.random() - 0.5) * 0.15;
              material.emissive.setHex(0xff007f);
              setTimeout(() => {
                coin.position.set(0, 0, 0);
                material.emissive.setHex(0x110522);
              }, 60);
            }
          }

          renderer.render(scene, camera);
        }

        animate();

        // 窗口尺寸自适应
        window.addEventListener('resize', () => {
          camera.aspect = container.clientWidth / container.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(container.clientWidth, container.clientHeight);
        });
      });
    } else {
      checkWebGLAndFallback(false);
    }
  }
  ```
- [ ] **步骤 2：在浏览器中打开验证 3D 硬币的渲染、反光及旋转抖动特效**
  - 使用本地 HTTP Server 打开 `index.html`。
  - 确认 Canvas 中正确出现了旋转的 3D 立体硬币。
  - 观察硬币的两侧反射出的红色和青色亮斑，并检查是否每隔几秒会有瞬间的震颤（Glitch Jitter）以及材质闪烁。
- [ ] **步骤 3：Commit**
  运行：
  ```bash
  git add coin-3d.js
  git commit -m "feat: implement Three.js 3D coin rendering and random glitch jitter"
  ```

---

### 任务 6：端到端与响应式适配调优

- [ ] **步骤 1：测试在移动设备视口下的响应式结构表现**
  - 在浏览器开发者工具中，切换为手机视口（如 iPhone 14 Pro 宽度 393px）。
  - 确认右侧的 3D 金币 Canvas 自动排列至文字下方，且布局完全居中、文字无任何溢出容器（无 overflow）。
- [ ] **步骤 2：进行最后的性能与动效减弱控制测试**
  - 确认点击 [CONNECT_WALLET] 按钮能正确模拟连接效果，且币价 Ticker 正常跳动。
  - 模拟系统开启“减弱动态效果 (Reduce Motion)”后，观察 3D 硬币是否停止旋转、Glitch 是否全部静止。
- [ ] **步骤 3：最终发布 Commit**
  运行：
  ```bash
  git commit --allow-empty -m "feat: complete all modules of DickCoin cyberpunk website"
  ```

---

## 验证计划

1. **自动测试**：
   - 运行单元测试保证代币逻辑与优雅降级完全跑通：
     ```bash
     npm test
     ```
2. **人工测试**：
   - 用本地浏览器开启 `index.html` 检查 Three.js 3D 金属硬币的主角渲染与故障发光。
   - 打开调试面板将 WebGL 禁用，确认页面能瞬间优雅降级展示 CSS 2D 旋转金币，绝不抛错。
