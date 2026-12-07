import { AudioManager } from '../../utils/audio/AudioManager.js';

const BUTTON_ID = 'music-toggle-button';
const STYLE_ID = 'music-toggle-button-style';

const STYLES = `
#${BUTTON_ID} {
  position: absolute;
  top: 3.0%;
  right: 3.0%;
  width: clamp(28px, 5.4%, 56px);
  aspect-ratio: 1;
  padding: 0;
  border: 2px solid #ffffff;
  border-radius: 50%;
  background: rgba(36, 29, 122, 0.92);
  color: #ffffff;
  cursor: pointer;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
  transition: transform 0.12s ease, background-color 0.12s ease;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
#${BUTTON_ID}:hover { transform: scale(1.08); background: rgba(85, 73, 227, 0.95); }
#${BUTTON_ID}:active { transform: scale(0.94); }
#${BUTTON_ID}:focus-visible { outline: 3px solid #ffd54a; outline-offset: 2px; }
#${BUTTON_ID} svg { width: 62%; height: 62%; display: block; overflow: visible; }
#${BUTTON_ID} .music-toggle-slash { display: none; }
#${BUTTON_ID}[aria-pressed="true"] .music-toggle-slash { display: block; }
#${BUTTON_ID}[aria-pressed="true"] .music-toggle-waves { opacity: 0.45; }
`;

const ICON = `
<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M4 9v6h4l5 4.5v-15L8 9H4z" fill="currentColor"/>
  <g class="music-toggle-waves" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
    <path d="M16 9.2a4 4 0 0 1 0 5.6"/>
    <path d="M18.6 6.6a7.6 7.6 0 0 1 0 10.8"/>
  </g>
  <line class="music-toggle-slash" x1="3" y1="3" x2="21" y2="21"
        stroke="#ff2b2b" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;

function injectStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = STYLES;
  document.head.appendChild(style);
}

// Botão HTML sobreposto ao jogo (canto superior direito), visível em todas as telas.
// Liga/desliga apenas a música de fundo; efeitos sonoros continuam normalmente.
export function createMusicToggleButton(container) {
  if (!container) return null;

  const existing = document.getElementById(BUTTON_ID);
  if (existing) existing.remove();

  injectStyles();

  const button = document.createElement('button');
  button.id = BUTTON_ID;
  button.type = 'button';
  button.innerHTML = ICON;

  const render = (muted) => {
    button.setAttribute('aria-pressed', String(muted));
    const label = muted ? 'Ativar música' : 'Desativar música';
    button.setAttribute('aria-label', label);
    button.title = label;
  };

  button.addEventListener('click', () => {
    AudioManager.toggleMusicMuted();
    button.blur(); // evita que Espaço/Enter reative o botão sem querer durante o jogo
  });

  AudioManager.onMusicMuteChange(render);
  render(AudioManager.isMusicMuted());

  container.appendChild(button);
  return button;
}
