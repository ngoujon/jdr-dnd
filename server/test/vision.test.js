import { test } from 'node:test';
import assert from 'node:assert/strict';
import { visionTokenData, visionTokenPatch } from '../src/lib/vision.js';

test('un jeton de vision est verrouillé, sans propriétaire et envoyé aux joueurs', () => {
  const data = visionTokenData(
    { sceneId: 's1', x: 10, y: 20, ownerId: 'joueur', characterId: 'perso', layer: 'GM', locked: false, visible: true },
    { scaleUnits: 1.5 },
  );
  assert.equal(data.isVision, true);
  assert.equal(data.locked, true);
  assert.equal(data.ownerId, null);
  assert.equal(data.characterId, null);
  assert.equal(data.layer, 'TOKEN');
  assert.equal(data.visible, true);
  assert.equal(data.showHealthBar, false);
  assert.equal(data.hp, null);
  assert.equal(data.x, 10);
});

test('portée par défaut : 6 cases de la scène', () => {
  assert.equal(visionTokenData({}, { scaleUnits: 1.5 }).lightRadius, 9);
  assert.equal(visionTokenData({}, { scaleUnits: 5 }).lightRadius, 30);
  assert.equal(visionTokenData({}, {}).lightRadius, 9);
  assert.equal(visionTokenData({ lightRadius: 4.5 }, { scaleUnits: 1.5 }).lightRadius, 4.5);
});

test('nom par défaut et jeton créé désactivé si demandé', () => {
  assert.equal(visionTokenData({}).name, 'Vision');
  assert.equal(visionTokenData({ name: 'Couloir' }).name, 'Couloir');
  assert.equal(visionTokenData({ visible: false }).visible, false);
});

test('une modification ne peut ni le lier, ni le déverrouiller, ni changer son calque', () => {
  const patch = visionTokenPatch({
    lightRadius: 12,
    visible: false,
    name: 'Porte',
    characterId: 'perso',
    ownerId: 'joueur',
    layer: 'GM',
    locked: false,
  });
  assert.deepEqual(patch, { lightRadius: 12, visible: false, name: 'Porte' });
});
