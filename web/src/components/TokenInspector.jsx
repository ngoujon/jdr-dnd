import { useState } from 'react';
import { useTable } from '../lib/store.js';
import { CONDITIONS, speedToMeters, metersToSpeed } from '../lib/dnd.js';
import { Modal, LazyInput, useToast } from './Ui.jsx';
import { AssetLibrary } from './AssetLibrary.jsx';

/// Multiples de la longueur de reference de la scene, nommes d'apres les
/// categories de taille D&D 5e.
const SIZES = [
  { label: 'TP', factor: 0.5, title: 'Très petite' },
  { label: 'M', factor: 1, title: 'Moyenne' },
  { label: 'G', factor: 2, title: 'Grande' },
  { label: 'TG', factor: 3, title: 'Très grande' },
  { label: 'Gig', factor: 4, title: 'Gigantesque' },
];

/// Portees proposees pour un jeton de vision, en cases de la scene.
const VISION_CELLS = [2, 4, 6, 8, 12];

/** Panneau du jeton de vision (MJ) : nom, portee, activation, copie, retrait. */
function VisionInspector({ token, onClose }) {
  const scene = useTable((s) => s.scene);
  const patchToken = useTable((s) => s.patchToken);
  const deleteToken = useTable((s) => s.deleteToken);
  const duplicateTokens = useTable((s) => s.duplicateTokens);
  const toast = useToast();
  const set = (patch) => patchToken(token.id, patch).catch((err) => toast(err.message, 'error'));
  const unit = scene?.unitLabel || 'm';
  const scaleUnits = scene?.scaleUnits || 1.5;
  const format = (n) => String(Math.round(n * 10) / 10).replace('.', ',');

  return (
    <aside className="token-inspector card">
      <header className="row">
        <h4 className="panel-title">👁 Jeton de vision</h4>
        <span className="spacer" />
        <button type="button" className="btn ghost icon" onClick={onClose} aria-label="Fermer">
          ✕
        </button>
      </header>

      <div className="field">
        <label>Nom (visible par vous seul)</label>
        <LazyInput className="input sm" value={token.name} onCommit={(name) => set({ name })} />
      </div>

      <div className="field">
        <label>Portée ({unit})</label>
        <LazyInput
          className="input sm"
          type="number"
          min="0"
          max="500"
          step={scaleUnits}
          value={token.lightRadius}
          onCommit={(v) => {
            const radius = Number(String(v).replace(',', '.'));
            if (!Number.isFinite(radius) || radius < 0 || radius > 500) {
              return toast(`Portée entre 0 et 500 ${unit}`, 'error');
            }
            return set({ lightRadius: radius });
          }}
        />
        <div className="seg small">
          {VISION_CELLS.map((cells) => {
            const radius = cells * scaleUnits;
            return (
              <button
                key={cells}
                type="button"
                className={Math.abs(token.lightRadius - radius) < 0.01 ? 'active' : ''}
                title={`${cells} cases`}
                onClick={() => set({ lightRadius: radius })}
              >
                {format(radius)}
              </button>
            );
          })}
        </div>
      </div>

      <label className="check">
        <input type="checkbox" checked={token.visible} onChange={(e) => set({ visible: e.target.checked })} />
        Actif : dévoile le brouillard pour les joueurs
      </label>
      <p className="faint" style={{ fontSize: 11, margin: 0 }}>
        Les joueurs voient la zone dévoilée, jamais le jeton. Vous seul pouvez le déplacer.
      </p>

      <hr className="divider" />
      <div className="row" style={{ gap: 6 }}>
        <button
          type="button"
          className="btn sm block"
          title="Dupliquer le jeton (Ctrl/Cmd + D)"
          onClick={() => duplicateTokens([token.id]).catch((err) => toast(err.message, 'error'))}
        >
          Dupliquer
        </button>
        <button
          type="button"
          className="btn sm danger block"
          onClick={() => {
            deleteToken(token.id).catch((err) => toast(err.message, 'error'));
            onClose();
          }}
        >
          Supprimer
        </button>
      </div>
    </aside>
  );
}

/** Panneau d'édition du pion selectionne. */
export function TokenInspector({ tokenId, onClose }) {
  const token = useTable((s) => s.tokens.find((t) => t.id === tokenId));
  const scene = useTable((s) => s.scene);
  const isGM = useTable((s) => s.isGM);
  const characters = useTable((s) => s.characters);
  const patchToken = useTable((s) => s.patchToken);
  const deleteToken = useTable((s) => s.deleteToken);
  const adjustTokenHp = useTable((s) => s.adjustTokenHp);
  const duplicateTokens = useTable((s) => s.duplicateTokens);
  const toast = useToast();
  const [picking, setPicking] = useState(false);
  const [amount, setAmount] = useState('');

  if (!token) return null;
  if (token.isVision) return <VisionInspector token={token} onClose={onClose} />;
  const scalePx = scene?.scalePx || 70;
  const character = characters.find((c) => c.id === token.characterId);
  const set = (patch) => patchToken(token.id, patch).catch(() => {});
  const applyHp = (sign) => {
    const value = Math.abs(Math.round(Number(amount)));
    if (!value) return;
    adjustTokenHp(token.id, sign * value)
      .then(() => setAmount(''))
      .catch((err) => toast(err.message, 'error'));
  };
  const hpLog = Array.isArray(token.hpLog) ? token.hpLog : [];
  const damageTaken = hpLog.reduce((sum, e) => sum + (e.delta < 0 ? -e.delta : 0), 0);

  return (
    <aside className="token-inspector card">
      <header className="row">
        <h4 className="panel-title">Pion</h4>
        <span className="spacer" />
        <button type="button" className="btn ghost icon" onClick={onClose} aria-label="Fermer">
          ✕
        </button>
      </header>

      <div className="field">
        <label>Nom</label>
        <LazyInput className="input sm" value={token.name} onCommit={(name) => set({ name })} />
      </div>

      <div className="row" style={{ gap: 6 }}>
        <button type="button" className="btn sm block" onClick={() => setPicking(true)}>
          Changer l'image
        </button>
        {isGM ? (
          <button
            type="button"
            className="btn sm"
            title="Dupliquer le pion (Ctrl/Cmd + D)"
            onClick={() => duplicateTokens([token.id]).catch((err) => toast(err.message, 'error'))}
          >
            Dupliquer
          </button>
        ) : null}
      </div>

      <div className="field">
        <label>Taille</label>
        <div className="seg small">
          {SIZES.map((size) => (
            <button
              key={size.label}
              type="button"
              title={size.title}
              className={Math.abs(token.width / scalePx - size.factor) < 0.05 ? 'active' : ''}
              onClick={() => set({ width: scalePx * size.factor, height: scalePx * size.factor })}
            >
              {size.label}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label>Dégâts / soins</label>
        <form
          className="hp-adjust"
          onSubmit={(e) => {
            e.preventDefault();
            applyHp(-1);
          }}
        >
          <input
            className="input sm"
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="Montant"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button type="submit" className="btn sm danger" disabled={!Number(amount)} title="Entrée : dégâts">
            − Dégâts
          </button>
          <button type="button" className="btn sm" disabled={!Number(amount)} onClick={() => applyHp(1)}>
            + Soins
          </button>
        </form>
      </div>

      {isGM && hpLog.length ? (
        <div className="field">
          <label className="row">
            Historique des PV
            <span className="spacer" />
            <span className="faint">{damageTaken} dégâts subis</span>
          </label>
          <ol className="hp-log scroll">
            {hpLog
              .slice()
              .reverse()
              .map((entry) => (
                <li key={entry.at + entry.delta}>
                  <span className={entry.delta < 0 ? 'dmg' : 'heal'}>
                    {entry.delta > 0 ? '+' : ''}
                    {entry.delta}
                  </span>
                  <span className="faint">→ {entry.hp} PV</span>
                  <span className="spacer" />
                  <span className="faint">
                    {entry.by} · {new Date(entry.at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </li>
              ))}
          </ol>
          <button type="button" className="btn xs ghost" onClick={() => set({ hpLog: [] })}>
            Effacer l'historique
          </button>
        </div>
      ) : null}

      <div className="grid-2">
        <div className="field">
          <label>PV</label>
          <LazyInput
            className="input sm"
            type="number"
            value={token.hp ?? ''}
            onCommit={(v) => set({ hp: v === '' ? null : Number(v) })}
          />
        </div>
        <div className="field">
          <label>PV max</label>
          <LazyInput
            className="input sm"
            type="number"
            value={token.maxHp ?? ''}
            onCommit={(v) => set({ maxHp: v === '' ? null : Number(v) })}
          />
        </div>
        <div className="field">
          <label>CA</label>
          <LazyInput
            className="input sm"
            type="number"
            value={token.ac ?? ''}
            onCommit={(v) => set({ ac: v === '' ? null : Number(v) })}
          />
        </div>
        <div className="field">
          <label title="Distance parcourue en un tour, en mètres. Sert au cercle de portée affiché sur la carte. Vide : vitesse du personnage lié.">
            Vitesse (m)
          </label>
          <LazyInput
            className="input sm"
            type="number"
            min="0"
            step="1.5"
            value={speedToMeters(token.speed) ?? ''}
            placeholder={character?.speed != null ? String(speedToMeters(character.speed)) : '9'}
            onCommit={(v) =>
              set({ speed: v === '' ? null : metersToSpeed(String(v).replace(',', '.')) })
            }
          />
        </div>
        <div className="field">
          <label>Rotation</label>
          <LazyInput
            className="input sm"
            type="number"
            value={Math.round(token.rotation || 0)}
            onCommit={(v) => set({ rotation: Number(v) || 0 })}
          />
        </div>
      </div>

      <div className="field">
        <label>États</label>
        <div className="condition-grid">
          {CONDITIONS.map((condition) => {
            const active = (token.conditions || []).includes(condition.key);
            return (
              <button
                key={condition.key}
                type="button"
                className={`condition-chip ${active ? 'active' : ''}`}
                style={active ? { background: condition.color, borderColor: condition.color } : undefined}
                title={condition.label}
                onClick={() =>
                  set({
                    conditions: active
                      ? token.conditions.filter((c) => c !== condition.key)
                      : [...(token.conditions || []), condition.key],
                  })
                }
              >
                <span>{condition.icon}</span>
                <em>{condition.label}</em>
              </button>
            );
          })}
        </div>
      </div>

      <label className="check">
        <input
          type="checkbox"
          checked={token.showNameplate}
          onChange={(e) => set({ showNameplate: e.target.checked })}
        />
        Afficher le nom
      </label>
      <label className="check">
        <input
          type="checkbox"
          checked={token.showHealthBar}
          onChange={(e) => set({ showHealthBar: e.target.checked })}
        />
        Afficher la barre de vie
      </label>
      {isGM ? (
        <p className="faint" style={{ fontSize: 11, margin: 0 }}>
          Les PV des pions qui n'appartiennent pas à un joueur ne sont jamais envoyés aux joueurs.
        </p>
      ) : null}

      {isGM ? (
        <>
          <hr className="divider" />
          <label className="check">
            <input type="checkbox" checked={token.visible} onChange={(e) => set({ visible: e.target.checked })} />
            Visible par les joueurs
          </label>
          <label className="check">
            <input type="checkbox" checked={token.locked} onChange={(e) => set({ locked: e.target.checked })} />
            Verrouillé
          </label>

          <div className="field">
            <label>Calque</label>
            <select className="select sm" value={token.layer} onChange={(e) => set({ layer: e.target.value })}>
              <option value="BACKGROUND">Decor (fond)</option>
              <option value="OBJECT">Objets</option>
              <option value="TOKEN">Pions</option>
              <option value="GM">Calque MJ</option>
            </select>
          </div>

          <div className="grid-2">
            <div className="field">
              <label>Aura (px)</label>
              <LazyInput
                className="input sm"
                type="number"
                value={token.auraRadius}
                onCommit={(v) => set({ auraRadius: Number(v) || 0 })}
              />
            </div>
            <div className="field">
              <label>Couleur</label>
              <input
                className="input sm color"
                type="color"
                value={token.auraColor}
                onChange={(e) => set({ auraColor: e.target.value })}
              />
            </div>
          </div>

          <div className="field">
            <label>Lié au personnage</label>
            <select
              className="select sm"
              value={token.characterId || ''}
              onChange={(e) => set({ characterId: e.target.value || null })}
            >
              <option value="">Aucun</option>
              {characters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                  {c.isNpc ? ' (PNJ)' : ''}
                </option>
              ))}
            </select>
          </div>
        </>
      ) : null}

      {character ? (
        <p className="faint" style={{ fontSize: 12 }}>
          Lié a <strong>{character.name}</strong> — niv. {character.level} {character.class}
        </p>
      ) : null}

      <hr className="divider" />
      <button
        type="button"
        className="btn danger block"
        onClick={() => {
          deleteToken(token.id).catch(() => {});
          onClose();
        }}
      >
        Retirer de la carte
      </button>

      <Modal open={picking} title="Image du pion" onClose={() => setPicking(false)} size="lg">
        <AssetLibrary
          filterKind="TOKEN"
          uploadKind="TOKEN"
          onPick={(asset) => {
            set({ imageUrl: asset.url });
            setPicking(false);
          }}
        />
      </Modal>
    </aside>
  );
}
