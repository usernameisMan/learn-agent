// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { checkWebGLAndFallback } from '../coin-3d.js';

describe('WebGL Detection and Fallback', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="coin-container"><canvas id="coin-canvas"></canvas></div>';
  });

  it('should inject CSS fallback element when WebGL is unsupported', () => {
    // 模拟 WebGL 不支持（传入 hasWebGL = false）
    const hasWebGL = false;
    checkWebGLAndFallback(hasWebGL);

    const canvas = document.getElementById('coin-canvas');
    const fallback = document.querySelector('.css-coin-fallback');

    expect(canvas).toBeNull();
    expect(fallback).not.toBeNull();
    expect(fallback.className).toContain('css-coin-fallback');
    expect(fallback.innerHTML).toContain('$DICK');
  });
});
