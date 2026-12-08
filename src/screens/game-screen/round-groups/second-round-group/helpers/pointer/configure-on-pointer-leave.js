import { onPointerLeave } from './on-pointer-leave.js';
import { handleCardDrop } from '../handle/handle-card-drop.js';

export function configureOnPointerLeave(secondRoundGroupInstance) {
  // Mantém a referência para remover o listener quando a etapa for destruída.
  const handlePointerLeave = () => {
    onPointerLeave({
      cards: secondRoundGroupInstance.selectedCards,
      app: secondRoundGroupInstance.app,
      onDrop: (card) => handleCardDrop(card, secondRoundGroupInstance),
    });
  };

  secondRoundGroupInstance._handleViewPointerLeave = handlePointerLeave;
  secondRoundGroupInstance.app.view.addEventListener('pointerleave', handlePointerLeave);
}
