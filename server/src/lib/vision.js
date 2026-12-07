/**
 * Jetons de vision : marqueurs poses par le MJ qui devoilent le brouillard
 * dans un cercle. Module sans dependance, pour etre teste sans base.
 */

/** Rayon par defaut : 6 cases de la scene (9 m sur une grille de 1,5 m). */
export const DEFAULT_VISION_CELLS = 6;

/**
 * Donnees de creation d'un jeton de vision. Il reste visible et sur le calque
 * des pions, sinon il ne serait jamais envoye aux joueurs et ne leur
 * devoilerait rien ; verrouille et sans proprietaire, seul le MJ le manipule.
 */
export const visionTokenData = (data, scene = {}) => {
  const scaleUnits = scene.scaleUnits || 1.5;
  const radius = Number(data.lightRadius);
  return {
    ...data,
    isVision: true,
    name: data.name || 'Vision',
    layer: 'TOKEN',
    visible: data.visible ?? true,
    locked: true,
    ownerId: null,
    characterId: null,
    hp: null,
    maxHp: null,
    ac: null,
    speed: null,
    showHealthBar: false,
    lightRadius: radius > 0 ? radius : DEFAULT_VISION_CELLS * scaleUnits,
  };
};

/**
 * Modification d'un jeton de vision par le MJ : il ne peut ni etre lie a un
 * personnage ou a un joueur, ni changer de calque, ni etre deverrouille.
 */
export const visionTokenPatch = (data) => {
  const { characterId: _c, ownerId: _o, layer: _l, locked: _k, ...rest } = data;
  return rest;
};
