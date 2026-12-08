import { GLOBAL_COLORS } from '../../../../../../../styles/colors/global-colors.js';

export function onDragEnd({ app, card, onDrop }) {
  endDrag(card);
  removeGlobalEvents(app, card);
  card.changeBorderColor(GLOBAL_COLORS.SECONDARY);
  if (onDrop) onDrop(card);
}

const endDrag = (card) => {
  if (!card.dragging) return;
  card.dragging = false;
  card.data = null;
  card.cursor = 'pointer';
  // O resultado do drop controla a cor final da borda.
};

const removeGlobalEvents = (app, card) => {
  if (card._dragMoveHandler) {
    app.stage.off('pointermove', card._dragMoveHandler);
    card._dragMoveHandler = null;
  }
};
