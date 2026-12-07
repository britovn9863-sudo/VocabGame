/**
 * Detecta quando uma figura foi solta suficientemente perto/de encontro ao espaço.
 * A área de destino é ligeiramente ampliada e basta uma pequena parte da figura
 * entrar nela. Isso evita exigir que a criança acerte exatamente o centro.
 */
export function isOverlapping(card, target, minimumOverlap = 0.10) {
  if (!card || !target || card.destroyed || target.destroyed) return false;

  const cardBounds = card.getBounds();
  const targetBounds = target.getBounds();

  if (!cardBounds.width || !cardBounds.height || !targetBounds.width || !targetBounds.height) {
    return false;
  }

  // Amplia a zona de aceitação em 18% de cada lado do espaço visível.
  const expandX = targetBounds.width * 0.18;
  const expandY = targetBounds.height * 0.18;
  const targetLeft = targetBounds.x - expandX;
  const targetTop = targetBounds.y - expandY;
  const targetRight = targetBounds.x + targetBounds.width + expandX;
  const targetBottom = targetBounds.y + targetBounds.height + expandY;

  const overlapWidth = Math.max(
    0,
    Math.min(cardBounds.x + cardBounds.width, targetRight) - Math.max(cardBounds.x, targetLeft)
  );
  const overlapHeight = Math.max(
    0,
    Math.min(cardBounds.y + cardBounds.height, targetBottom) - Math.max(cardBounds.y, targetTop)
  );

  const overlapArea = overlapWidth * overlapHeight;
  const cardArea = cardBounds.width * cardBounds.height;

  // 10% da figura dentro da zona ampliada já é suficiente para reconhecer o drop.
  return cardArea > 0 && overlapArea / cardArea >= minimumOverlap;
}

/** Retorna a proporção de sobreposição para escolher o alvo mais próximo. */
export function getOverlapRatio(card, target) {
  if (!card || !target || card.destroyed || target.destroyed) return 0;
  const a = card.getBounds();
  const b = target.getBounds();
  if (!a.width || !a.height || !b.width || !b.height) return 0;

  const expandX = b.width * 0.18;
  const expandY = b.height * 0.18;
  const left = b.x - expandX;
  const top = b.y - expandY;
  const right = b.x + b.width + expandX;
  const bottom = b.y + b.height + expandY;
  const width = Math.max(0, Math.min(a.x + a.width, right) - Math.max(a.x, left));
  const height = Math.max(0, Math.min(a.y + a.height, bottom) - Math.max(a.y, top));
  return (width * height) / (a.width * a.height);
}
