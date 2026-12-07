import { App } from '../../../../../app/App.js';

export const titlePosition = {
  desktop: {
    getPositionX: () => {
      return App.getInstance().renderer.screen.width / 2;
    },
    getPositionY: () => {
      return 90;
    },
  },
  mobile: {
    getPositionX: () => {
      return App.getInstance().renderer.screen.width / 2;
    },
    getPositionY: () => {
      return 90;
    },
  },
};
