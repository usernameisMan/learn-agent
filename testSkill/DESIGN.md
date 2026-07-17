# Design

## Theme

- **Aesthetic Register**: brand
- **Design Intent**: 迷幻前卫的实验性独立音乐人/艺术作品集，通过流动的光影、缓慢深邃的缩放和前卫混排的字体，营造出迷幻、艺术感与先锋感并存的“神秘电音”氛围。

## Palette

这里使用 OKLCH 色彩空间来保证高饱和度霓虹色彩在现代浏览器中的最佳呈现与感知均匀度。

- **Background (Deep Space)**: `oklch(12% 0.06 280)` - 极深靛蓝，作为浩瀚神秘的电音背景。
- **Surface (Card/Box)**: `oklch(18% 0.07 280)` - 微亮深紫，用于模块或容器，具有略微的紫色偏置。
- **Ink (Core Text)**: `oklch(97% 0.01 280)` - 带微弱蓝紫调的冰白，提供高对比度的阅读体感。
- **Ink Muted (Secondary Text)**: `oklch(70% 0.04 280)` - 迷雾紫灰，用于次要说明与注释。
- **Brand Primary (Neon Magenta)**: `oklch(68% 0.28 335)` - 极具挑衅感的高饱和度霓虹洋红，用于核心强调。
- **Brand Secondary (Neon Cyan)**: `oklch(78% 0.22 195)` - 冰冷迷幻的霓虹青色，用作呼吸感对比和次要强调点。

## Typography

前卫衬线体与冷酷无衬线的强烈混排，构建不对称的先锋张力。

- **Display/Hero Font**: `"Syne" / "Playfair Display", serif`
  - 大量使用斜体与极粗字重混排。
  - Display 头部的 letter-spacing 限制在 `-0.02em` 到 `-0.03em` 之间，绝对不触碰 `-0.04em` 的极限拥挤线。
  - 使用 `text-wrap: balance`。
- **Body Font**: `"Inter", "Outfit", sans-serif`
  - 清晰的几何或人文无衬线，字重以 `400` 和 `500` 为主，行高 `1.6`。
  - 限制行宽在 `60ch - 70ch` 内。

## Motion

设计流体般缓慢且充满吸入感的动效，抛弃常规的生硬弹跳。

- **Core Ease**: `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-expo) - 缓慢但高级的指数级减速。
- **Fluid Transition**: 结合 CSS `backdrop-filter` 的模糊过渡（`blur(0px) -> blur(20px)`）与缓慢的缩放（`scale(1.03) -> scale(1)`），营造出空间流动感。
- **Reduced Motion**: 
  ```css
  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
  ```

## Components

1. **先锋歌单/曲目列表**:
   - 抛弃网格卡片，采用大字排版的不规则纵向列表。
   - Hover 时触发霓虹背景色块的液体扩张（使用 SVG clip-path 变形过渡）。
2. **沉浸式音乐播放控制器**:
   - 位于底部或侧边的极简悬浮条，结合毛玻璃（`backdrop-filter`）与霓虹渐变边框，并具有微弱的呼吸感。
