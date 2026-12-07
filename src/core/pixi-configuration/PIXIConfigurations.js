// Tamanho lógico do jogo (layout/posições são calculados em cima disso).
const LOGICAL_LANDSCAPE_WIDTH = 842
const LOGICAL_LANDSCAPE_HEIGHT = 582

// Largura alvo do buffer de renderização: Full HD (1920px).
const FULL_HD_WIDTH = 1920

// Resolução = pixels reais renderizados / pixels lógicos.
// 1920 / 842 ≈ 2.28  ->  canvas renderizado em ~1920x1327 (paisagem) ou ~1336x1908 (retrato).
// Nunca fica abaixo do devicePixelRatio da tela (ex.: monitores 4K / retina).
const APP_RESOLUTION = Math.max(
  FULL_HD_WIDTH / LOGICAL_LANDSCAPE_WIDTH,
  window.devicePixelRatio || 1
)

export function getPIXIConfigurations() {
  return {
    backgroundColor: 0x241D7A,
    antialias: true,
    autoDensity: true, // mantém o tamanho CSS lógico; só aumenta os pixels internos
    width: LOGICAL_LANDSCAPE_WIDTH,
    height: LOGICAL_LANDSCAPE_HEIGHT,
    resolution: APP_RESOLUTION,
  };
}
