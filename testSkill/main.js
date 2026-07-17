export function updateTickerPrice(basePrice) {
  // 生成 [-5%, +5%] 之间的浮动，保证不等于原值
  let changePercent = 0;
  while (changePercent === 0) {
    changePercent = (Math.random() * 10 - 5) / 100;
  }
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

// 页面初始化及浏览器交互绑定逻辑
if (typeof window !== 'undefined' && typeof window.document !== 'undefined' && typeof process === 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    const priceText = document.getElementById('price-value');
    let base = 0.04269;
    
    // 币价定时波动
    setInterval(() => {
      base = updateTickerPrice(base);
      if (priceText) {
        priceText.textContent = `$${base}`;
      }
    }, 2000);

    // 购买流步骤节点切换
    const nodes = document.querySelectorAll('.buy-node');
    const instructions = document.querySelectorAll('.node-instruction');
    nodes.forEach((node, idx) => {
      node.addEventListener('click', () => {
        handleNodeToggle(idx, instructions);
        nodes.forEach((n, i) => n.classList.toggle('active', i === idx));
      });
    });

    // Mock 钱包连接按钮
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
