/**
 * Brouillard de guerre : rectangles poses par le MJ, puis cercles des jetons
 * de vision. Module sans dependance (teste avec `npm test`).
 */

/** Rayon d'un jeton de vision en pixels de scene : `lightRadius` est exprime
 *  dans l'unite de la scene (scalePx pixels = scaleUnits unites). */
export const visionRadiusPx = (token, scene) =>
  ((Number(token?.lightRadius) || 0) / (scene?.scaleUnits || 1.5)) * (scene?.scalePx || 70);

/**
 * Cercles devoiles par les jetons de vision actifs (visibles des joueurs).
 * `positions` donne la position en cours de glisser d'un jeton, s'il y en a
 * une : la zone devoilee suit alors le jeton en direct.
 */
export const visionCircles = (tokens, scene, positions = {}) =>
  (tokens || [])
    .filter((t) => t.isVision && t.visible && t.lightRadius > 0)
    .map((t) => {
      const at = positions[t.id] || t;
      return {
        id: t.id,
        cx: at.x + (t.width || 0) / 2,
        cy: at.y + (t.height || 0) / 2,
        r: visionRadiusPx(t, scene),
      };
    });

/**
 * Un point est-il sous le brouillard ? Les rectangles s'empilent dans l'ordre
 * (le dernier qui le couvre decide), puis les cercles de vision devoilent
 * par-dessus tout : c'est le meme ordre que le masque SVG de la carte.
 */
export const isPointFogged = (point, rects = [], circles = []) => {
  for (const c of circles) {
    if (Math.hypot(point.x - c.cx, point.y - c.cy) <= c.r) return false;
  }
  let hidden = true;
  for (const rect of rects) {
    const rx = Math.min(rect.x, rect.x + (rect.w ?? 0));
    const ry = Math.min(rect.y, rect.y + (rect.h ?? 0));
    const rw = Math.abs(rect.w ?? 0);
    const rh = Math.abs(rect.h ?? 0);
    if (point.x >= rx && point.x <= rx + rw && point.y >= ry && point.y <= ry + rh) {
      hidden = rect.mode !== 'reveal';
    }
  }
  return hidden;
};
