import { onPointerLeave } from './on-pointer-leave.js';

export function configureOnPointerLeave(secondRoundGroupInstance) {
  const handlePointerLeave = () => {
    onPointerLeave({
      cards: secondRoundGroupInstance.selectedCards,
      app: secondRoundGroupInstance.app,
    });
  };

  secondRoundGroupInstance._handleViewPointerLeave = handlePointerLeave;
  secondRoundGroupInstance.app.view.addEventListener('pointerleave', handlePointerLeave);
}
