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

// 1. 生成高精彩色彩绘贴图（正面与背面）
function createCoinColorMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // 深靛底色
  ctx.fillStyle = '#0c041c';
  ctx.fillRect(0, 0, 1024, 1024);

  // 亮青色电子芯片圆环
  ctx.strokeStyle = '#00ffff';
  ctx.lineWidth = 14;
  for (let r = 200; r < 460; r += 100) {
    ctx.beginPath();
    ctx.arc(512, 512, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 放射状芯片轨道
  ctx.strokeStyle = 'rgba(0, 255, 255, 0.4)';
  ctx.lineWidth = 6;
  for (let i = 0; i < 16; i++) {
    const angle = (i * Math.PI) / 8;
    ctx.beginPath();
    ctx.moveTo(512 + Math.cos(angle) * 200, 512 + Math.sin(angle) * 200);
    ctx.lineTo(512 + Math.cos(angle) * 450, 512 + Math.sin(angle) * 450);
    ctx.stroke();
  }

  // 霓虹粉 "DICK" 主 Logo 艺术字
  ctx.fillStyle = '#ff007f';
  ctx.font = '900 160px "Outfit", "Inter", Consolas, Monaco, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  // 白色发光边框以凸显对比度
  ctx.shadowColor = '#ffffff';
  ctx.shadowBlur = 10;
  ctx.fillText('DICK', 512, 512);

  // 外围指示科技点
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#00ffff';
  for (let i = 0; i < 16; i++) {
    const angle = (i * Math.PI) / 8;
    ctx.beginPath();
    ctx.arc(512 + Math.cos(angle) * 410, 512 + Math.sin(angle) * 410, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  return new THREE.CanvasTexture(canvas);
}

// 2. 生成对应的高清高度（凹凸）贴图
function createCoinBumpMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // 背景中性灰
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 1024, 1024);

  // 凹槽圆轨 (深色为凹)
  ctx.strokeStyle = '#202020';
  ctx.lineWidth = 14;
  for (let r = 200; r < 460; r += 100) {
    ctx.beginPath();
    ctx.arc(512, 512, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 凸出轨道 (亮色为凸)
  ctx.strokeStyle = '#c0c0c0';
  ctx.lineWidth = 6;
  for (let i = 0; i < 16; i++) {
    const angle = (i * Math.PI) / 8;
    ctx.beginPath();
    ctx.moveTo(512 + Math.cos(angle) * 200, 512 + Math.sin(angle) * 200);
    ctx.lineTo(512 + Math.cos(angle) * 450, 512 + Math.sin(angle) * 450);
    ctx.stroke();
  }

  // 核心凸起文字 "DICK"
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 160px "Outfit", "Inter", Consolas, Monaco, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('DICK', 512, 512);

  // 凸起指示点
  for (let i = 0; i < 16; i++) {
    const angle = (i * Math.PI) / 8;
    ctx.beginPath();
    ctx.arc(512 + Math.cos(angle) * 410, 512 + Math.sin(angle) * 410, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  return new THREE.CanvasTexture(canvas);
}

// 默认启动检测（仅在非测试环境和纯浏览器端执行）
if (typeof window !== 'undefined' && typeof window.document !== 'undefined' && typeof process === 'undefined') {
  const canvas = document.createElement('canvas');
  const hasWebGL = !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  
  if (hasWebGL) {
    document.addEventListener('DOMContentLoaded', () => {
      const container = document.getElementById('coin-container');
      const canvasEl = document.getElementById('coin-canvas');
      if (!container || !canvasEl) return;

      // 1. 初始化场景和摄像机
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 100);
      camera.position.z = 8;

      // 2. 初始化渲染器
      const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // 3. 载入高保真材质贴图
      const colorMap = createCoinColorMap();
      const bumpMap = createCoinBumpMap();

      // 4. 创建硬币实体组
      const coinGroup = new THREE.Group();

      // 精细硬币外镶边环 (Torus) - 用于呈现完美的边缘高光
      const rimGeom = new THREE.TorusGeometry(2.3, 0.08, 16, 100);
      const rimMaterial = new THREE.MeshStandardMaterial({
        color: 0x00ffff,
        metalness: 0.98,
        roughness: 0.1,
        emissive: 0x002222
      });
      const coinRim = new THREE.Mesh(rimGeom, rimMaterial);
      coinGroup.add(coinRim);

      // 硬币基底 (圆柱体)
      const baseGeom = new THREE.CylinderGeometry(2.3, 2.3, 0.22, 64);
      
      // 侧边防滑凹凸材质
      const sideMaterial = new THREE.MeshStandardMaterial({
        color: 0x00ffff,
        metalness: 0.95,
        roughness: 0.15,
        emissive: 0x001111
      });

      // 顶底面（包含发光 DICK 艺术字与拉丝芯片贴图）
      const faceMaterial = new THREE.MeshStandardMaterial({
        map: colorMap,
        bumpMap: bumpMap,
        bumpScale: 0.08,
        metalness: 0.93,
        roughness: 0.16,
        emissive: 0x090212
      });

      // CylinderGeometry 材质映射：[侧面, 顶部(正面), 底部(背面)]
      const materials = [sideMaterial, faceMaterial, faceMaterial];
      const coinBase = new THREE.Mesh(baseGeom, materials);
      coinBase.rotation.x = Math.PI / 2; // 立起面朝屏幕
      coinGroup.add(coinBase);

      scene.add(coinGroup);

      // 5. 赛博光源配置 (明暗呼吸感)
      const magentaLight = new THREE.PointLight(0xff007f, 6, 30);
      magentaLight.position.set(-6, 4, 5);
      scene.add(magentaLight);

      const cyanLight = new THREE.PointLight(0x00ffff, 6, 30);
      cyanLight.position.set(6, -4, 5);
      scene.add(cyanLight);

      const ambient = new THREE.AmbientLight(0xffffff, 0.25);
      scene.add(ambient);

      // 6. 减弱动效检测
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

      // 7. 动画渲染循环
      function animate() {
        requestAnimationFrame(animate);

        if (!mediaQuery.matches) {
          // 自转和微幅的正弦起伏
          coinGroup.rotation.y += 0.015;
          coinGroup.rotation.x = Math.sin(Date.now() * 0.001) * 0.12;

          // 赛博点光源强度的呼吸灯波动
          magentaLight.intensity = 5 + Math.sin(Date.now() * 0.003) * 1.5;
          cyanLight.intensity = 5 + Math.cos(Date.now() * 0.003) * 1.5;

          // 极其偶发 (0.3% 概率) 的轻微抖动信号干扰
          if (Math.random() < 0.003) {
            coinGroup.position.x = (Math.random() - 0.5) * 0.12;
            coinGroup.position.y = (Math.random() - 0.5) * 0.12;
            coinGroup.scale.set(1.05, 0.95, 1.05);

            setTimeout(() => {
              coinGroup.position.set(0, 0, 0);
              coinGroup.scale.set(1, 1, 1);
            }, 50);
          }
        }

        renderer.render(scene, camera);
      }

      animate();

      // 8. 窗口尺寸自适应
      window.addEventListener('resize', () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      });
    });
  } else {
    checkWebGLAndFallback(false);
  }
}
