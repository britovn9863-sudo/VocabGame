import { getPIXIConfigurations } from '../core/pixi-configuration/PIXIConfigurations.js';
import { applyStyles } from '../core/pixi-configuration/applyStyles.js';
import { Application } from "pixi.js"

export class App extends Application {
  static instance = null;

  static getInstance() {
    if (!App.instance) {
      App.instance = new App();
    }
    return App.instance;
  }

  screens = {};
  categories = {};

  constructor() {
    super(getPIXIConfigurations());
    applyStyles(this.view);
  }


  getSize() {
    const WIDTH = this.renderer.screen.width;
    const HEIGHT = this.renderer.screen.height;

    return { width: WIDTH, height: HEIGHT };
  }

  setSize(newWidth, newHeight) {
    this.renderer.resize(newWidth, newHeight);
    this.view.style.width = '100%';
    this.view.style.height = '100%';
  }
}
