import { describe, expect, it } from 'vitest';
import { FirePredictionModel } from './fireModel';

const model = FirePredictionModel.getInstance();
const weather = { temperature: 45, humidity: 10, windSpeed: 60, windDirection: 90, precipitation: 0 };
const spread = (hours: number, params?: { spreadRate: number; windEffect: number; terrainInfluence: number }) =>
  model.simulateFireSpread({ x: 400, y: 300, radius: 20 }, weather, hours, 800, 600, params);
const cells = (points: { x: number; y: number }[]) => points.map(p => `${p.x},${p.y}`);

describe('simulateFireSpread', () => {
  it('extends the previous hour instead of drawing a new fire', () => {
    const later = cells(spread(4));
    expect(later).toEqual(expect.arrayContaining(cells(spread(3))));
  });

  it('treats wind direction as a compass bearing (90 = east)', () => {
    const points = spread(4);
    const meanX = points.reduce((s, p) => s + p.x, 0) / points.length;
    expect(meanX).toBeGreaterThan(400);
  });

  it('does not spread when the spread rate is zero', () => {
    expect(spread(4, { spreadRate: 0, windEffect: 50, terrainInfluence: 30 })).toHaveLength(1);
  });
});
