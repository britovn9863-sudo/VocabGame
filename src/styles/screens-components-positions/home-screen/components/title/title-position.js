import { App } from '../../../../../app/App.js';

export const titlePosition = {
  desktop: {
    getPositionX: () => {
      return App.getInstance().renderer.screen.width / 2;
    },
    getPositionY: () => {
      return App.getInstance().renderer.screen.height / 2 - 160;
    },
  },
  mobile: {
    getPositionX: () => {
      return App.getInstance().renderer.screen.width / 2;
    },
    getPositionY: () => {
      return App.getInstance().renderer.screen.width / 2 - 130;
    },
  },
};
