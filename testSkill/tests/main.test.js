// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { updateTickerPrice, handleNodeToggle } from '../main.js';

describe('Ticker and Interaction Logic', () => {
  it('should generate fluctuating prices based on base price', () => {
    const basePrice = 0.04269;
    const newPrice = updateTickerPrice(basePrice);
    expect(newPrice).toBeGreaterThan(0);
    // 预期波动应该在 [-5%, +5%] 范围内
    expect(newPrice).toBeGreaterThanOrEqual(basePrice * 0.95);
    expect(newPrice).toBeLessThanOrEqual(basePrice * 1.05);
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
    expect(mockInstructions[1].style.display).toBe('none');
    expect(mockInstructions[3].style.display).toBe('none');
  });
});
