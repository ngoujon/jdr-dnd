import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isPointFogged, visionCircles, visionRadiusPx } from '../src/lib/fog.js';

const scene = { scalePx: 70, scaleUnits: 1.5 };
const vision = (over = {}) => ({
  id: 'v1',
  isVision: true,
  visible: true,
  lightRadius: 9,
  x: 965,
  y: 965,
  width: 70,
  height: 70,
  ...over,
});

test('le rayon suit l’échelle de la scène', () => {
  // 9 m = 6 cases de 1,5 m = 420 px
  assert.equal(visionRadiusPx({ lightRadius: 9 }, scene), 420);
  assert.equal(visionRadiusPx({ lightRadius: 0 }, scene), 0);
  // Valeurs par défaut de la scène : 70 px pour 1,5 m
  assert.equal(visionRadiusPx({ lightRadius: 3 }, {}), 140);
});

test('seuls les jetons de vision actifs avec une portée dévoilent', () => {
  const circles = visionCircles(
    [
      vision(),
      vision({ id: 'off', visible: false }),
      vision({ id: 'zero', lightRadius: 0 }),
      { id: 'goblin', x: 0, y: 0, width: 70, height: 70, lightRadius: 9, visible: true },
    ],
    scene,
  );
  assert.deepEqual(circles, [{ id: 'v1', cx: 1000, cy: 1000, r: 420 }]);
});

test('la zone suit le jeton pendant le glisser', () => {
  const [circle] = visionCircles([vision()], scene, { v1: { x: 65, y: 65 } });
  assert.equal(circle.cx, 100);
  assert.equal(circle.cy, 100);
});

test('un point dans le cercle est dévoilé, hors du cercle il reste caché', () => {
  const circles = visionCircles([vision()], scene);
  assert.equal(isPointFogged({ x: 1000, y: 1300 }, [], circles), false);
  assert.equal(isPointFogged({ x: 1000, y: 1500 }, [], circles), true);
});

test('le cercle dévoile même sous une zone masquée par le MJ', () => {
  const circles = visionCircles([vision()], scene);
  const rects = [{ mode: 'hide', x: 0, y: 0, w: 2000, h: 2000 }];
  assert.equal(isPointFogged({ x: 1000, y: 1000 }, rects, circles), false);
});

test('sans jeton de vision, les rectangles décident (le dernier gagne)', () => {
  const rects = [
    { mode: 'reveal', x: 0, y: 0, w: 100, h: 100 },
    { mode: 'hide', x: 50, y: 50, w: 100, h: 100 },
  ];
  assert.equal(isPointFogged({ x: 10, y: 10 }, rects), false);
  assert.equal(isPointFogged({ x: 60, y: 60 }, rects), true);
  assert.equal(isPointFogged({ x: 500, y: 500 }, rects), true);
  // Rectangle tracé à l'envers (largeur et hauteur négatives)
  assert.equal(isPointFogged({ x: 10, y: 10 }, [{ mode: 'reveal', x: 100, y: 100, w: -100, h: -100 }]), false);
});
