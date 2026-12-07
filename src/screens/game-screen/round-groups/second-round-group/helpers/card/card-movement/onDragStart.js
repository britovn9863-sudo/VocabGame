import { onGlobalDragMove } from './onGlobalDragMove.js';

export function onDragStart({ app, card, event }) {
  _bringChildToFront(card);
  _startDrag(card, event);
  _setupStage(app);
  _addGlobalEvents(app, card);
}

const _bringChildToFront = (card) => {
  if (card.parent) card.parent.addChild(card);
};

const _startDrag = (card, event) => {
  card.data = event.data;
  card.dragging = true;
  card.dragStart = { x: card.x, y: card.y };
  const position = event.data.getLocalPosition(card.parent);
  card.dragOffset = { x: position.x - card.x, y: position.y - card.y };
  card.cursor = 'grabbing';
};

const _setupStage = (app) => {
  app.stage.eventMode = 'static';
  app.stage.hitArea = app.screen;
};

const _addGlobalEvents = (app, card) => {
  // Registra apenas o listener deste card; evita remover eventos de outros componentes.
  card._dragMoveHandler = (event) => onGlobalDragMove(card, event);
  app.stage.on('pointermove', card._dragMoveHandler);
};
