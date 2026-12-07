/**
 * Se o ponteiro sair do canvas durante um arrasto, cancela a ação e devolve
 * a figura ao ponto de origem. A validação de acerto/erro só acontece no drop.
 */
export function onPointerLeave({ cards, app }) {
  cards.forEach((card) => {
    if (!card?.dragging) return;

    if (card.dragStart) {
      card.position.set(card.dragStart.x, card.dragStart.y);
    }
    card.dragging = false;
    card.data = null;
    card.cursor = 'pointer';

    if (card._dragMoveHandler) {
      app.stage.off('pointermove', card._dragMoveHandler);
      card._dragMoveHandler = null;
    }
    card.changeBorderColor(0xfb7302);
  });
}
