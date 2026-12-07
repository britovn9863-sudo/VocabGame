import { App } from '../../../../../app/App.js';

export const wellDoneTextPosition = {
  desktop: {
    getPositionX: () => {
      return App.getInstance().renderer.screen.width / 2;
    },
    getPositionY: () => {
      return App.getInstance().renderer.screen.height / 2;
    },
  },
  mobile: {
    getPositionX: () => {
      return App.getInstance().renderer.screen.width / 2;
    },
    getPositionY: () => {
      return App.getInstance().renderer.screen.height / 2;
    },
  },
};
