import { useTable } from '../lib/store.js';
import { useToast } from './Ui.jsx';

/** Apparence du jeton de vision : un oeil sur fond bleu nuit, propre au MJ. */
const VISION_STYLE = {
  shape: 'circle',
  fill: 'linear-gradient(160deg, #2c4a66, #121c28)',
  ring: '#7fb8e6',
  glyph: '👁',
  glyphColor: '#d6ecff',
};

const FOG_TOOLS = [
  { key: 'fog-reveal', icon: '☀', label: 'Révéler', hint: 'Effacer le brouillard sur une zone (R)' },
  { key: 'fog-hide', icon: '☁', label: 'Masquer', hint: 'Remettre du brouillard sur une zone (F)' },
];

/**
 * Barre du MJ, sous les outils de la carte : tout ce qui decide de ce que les
 * joueurs voient (brouillard, zones, jetons de vision). Sur petit ecran, les
 * libelles secondaires disparaissent et les boutons passent a la ligne.
 */
export function PlayerVisionBar({ tool, onToolChange, onSelect, viewRef }) {
  const scene = useTable((s) => s.scene);
  const visionCount = useTable((s) => s.tokens.filter((t) => t.isVision).length);
  const gmPawn = useTable((s) => s.tokens.find((t) => t.isGmPawn));
  const createToken = useTable((s) => s.createToken);
  const patchToken = useTable((s) => s.patchToken);
  const patchScene = useTable((s) => s.patchScene);
  const toast = useToast();
  if (!scene) return null;

  const run = (promise) => promise.catch((err) => toast(err.message, 'error'));
  const fogOn = Boolean(scene.fogEnabled);

  const addVision = async () => {
    const scalePx = scene.scalePx || 70;
    const center = viewRef.current?.center?.() || { x: scene.width / 2, y: scene.height / 2 };
    try {
      const token = await createToken({
        name: 'Vision',
        isVision: true,
        style: VISION_STYLE,
        x: Math.round(center.x - scalePx / 2),
        y: Math.round(center.y - scalePx / 2),
        width: scalePx,
        height: scalePx,
      });
      onToolChange('select');
      onSelect([token.id]);
      if (!fogOn) toast('Jeton posé. Activez le brouillard pour voir son effet.', 'info');
    } catch (err) {
      toast(err.message, 'error');
    }
  };

  return (
    <div className="vision-bar" role="toolbar" aria-label="Vision des joueurs">
      <span className="vision-bar-title" aria-hidden="true">
        👁<em> Vision des joueurs</em>
      </span>

      {/* En premier : sur telephone, la barre defile et ce bouton reste visible. */}
      <button
        type="button"
        className="btn xs"
        title="Poser un jeton de vision : il dévoile le brouillard autour de lui pour les joueurs. Vous seul le déplacez ; cliquez dessus pour régler sa portée."
        onClick={addVision}
      >
        + Jeton de vision
        {visionCount ? <span className="vision-bar-count">{visionCount}</span> : null}
      </button>

      {gmPawn ? (
        <button
          type="button"
          className={`btn xs ${gmPawn.visible ? '' : 'ghost'}`}
          aria-pressed={gmPawn.visible}
          title={
            gmPawn.visible
              ? 'Les joueurs voient votre pion MJ sur la carte. Cliquez pour le cacher.'
              : 'Votre pion MJ est caché aux joueurs (il place seulement votre voix). Cliquez pour le montrer.'
          }
          onClick={() => run(patchToken(gmPawn.id, { visible: !gmPawn.visible }))}
        >
          {gmPawn.visible ? '♛ Pion MJ visible' : '🙈 Pion MJ caché'}
        </button>
      ) : null}

      <button
        type="button"
        className={`btn xs ${fogOn ? 'active' : 'ghost'}`}
        aria-pressed={fogOn}
        title={fogOn ? 'Brouillard activé : cliquez pour le retirer' : 'Brouillard désactivé : cliquez pour l’activer'}
        onClick={() => run(patchScene({ fogEnabled: !fogOn }))}
      >
        ☁ Brouillard<em className="vision-bar-long"> {fogOn ? 'activé' : 'désactivé'}</em>
      </button>

      {fogOn ? (
        <>
          {FOG_TOOLS.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`tool-btn ${tool === item.key ? 'active' : ''}`}
              onClick={() => onToolChange(tool === item.key ? 'select' : item.key)}
              title={`${item.label} — ${item.hint}`}
              aria-pressed={tool === item.key}
            >
              <span aria-hidden="true">{item.icon}</span>
              <em>{item.label}</em>
            </button>
          ))}
          <button
            type="button"
            className="btn xs ghost"
            title="Remettre du brouillard partout (les jetons de vision continuent de dévoiler)"
            onClick={() => run(patchScene({ fogReveals: [] }))}
          >
            Tout masquer
          </button>
          <button
            type="button"
            className="btn xs ghost"
            title="Retirer le brouillard de toute la carte"
            onClick={() =>
              run(patchScene({ fogReveals: [{ id: 'all', mode: 'reveal', x: 0, y: 0, w: scene.width, h: scene.height }] }))
            }
          >
            Tout révéler
          </button>
        </>
      ) : null}
    </div>
  );
}
