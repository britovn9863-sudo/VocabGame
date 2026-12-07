import { GLOBAL_COLORS } from '../../../../../../../styles/colors/global-colors.js';

export function onDragEnd({ app, card, onDrop }) {
  // Evita executar o drop duas vezes (por exemplo, após sair do canvas e receber
  // depois um pointerupoutside). Um card cancelado já foi devolvido à origem.
  if (!card?.dragging) return;

  endDrag(card);
  removeGlobalEvents(app, card);
  card.changeBorderColor(GLOBAL_COLORS.SECONDARY);
  if (onDrop) onDrop(card);
}

const endDrag = (card) => {
  card.dragging = false;
  card.data = null;
  card.cursor = 'pointer';
};

const removeGlobalEvents = (app, card) => {
  if (card._dragMoveHandler) {
    app.stage.off('pointermove', card._dragMoveHandler);
    card._dragMoveHandler = null;
  }
};
