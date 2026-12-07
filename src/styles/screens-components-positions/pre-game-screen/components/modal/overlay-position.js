import { App } from '../../../../../app/App.js';

export const overlayPosition = {
  desktop: {
    getPositionX: () => {
      return App.getInstance().renderer.screen.width;
    },
    getPositionY: () => {
      return App.getInstance().renderer.screen.height;
    },
  },
  mobile: {
    getPositionX: () => {
      return App.getInstance().renderer.screen.width;
    },
    getPositionY: () => {
      return App.getInstance().renderer.screen.height;
    },
  },
};
