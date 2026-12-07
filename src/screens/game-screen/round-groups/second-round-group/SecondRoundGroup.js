import { Container } from 'pixi.js';
import { AudioManager } from '../../../../utils/audio/AudioManager.js';
import { secondRoundGroupStyles } from '../../../../styles/screens-components-styles/game-screen/round-groups/second-round-group/second-round-components-styles.js';
import * as SecondGroupHelpers from './helpers/second-group-helpers.js';

export class SecondRoundGroup extends Container {
  constructor(app, category, itemCards) {
    super();
    this.name = 'SecondRoundGroup';
    this.app = app;
    this.appContainer = document.getElementById('game-container');
    this.category = category;
    this.cards = itemCards;
    this.selectedCards = [];
    this.selectedNames = [];
    this.usedCards = [];
    this.usedNames = [];
    this.cardsCorrects = 0;
    this.containerRefs = [];
    this.currentRound = 10;

    this._handleViewPointerLeave = null;
    this._initialize();
  }

  _setResponsive() {
    const isPortrait = window.matchMedia('(orientation: portrait)').matches;
    this.updateResponsive(isPortrait);
  }

  updateResponsive(isPortrait) {
    if (isPortrait) {
      this.cards.forEach((card) => {
        card.updateStyle(secondRoundGroupStyles.card.mobile);
        card.changeImageSize(secondRoundGroupStyles.card.mobile);
        card.width = secondRoundGroupStyles.card.mobile.width;
        card.height = secondRoundGroupStyles.card.mobile.height;
      });
    } else {
      this.cards.forEach((card) => {
        card.updateStyle(secondRoundGroupStyles.card.desktop);
        card.changeImageSize(secondRoundGroupStyles.card.desktop);
        card.width = secondRoundGroupStyles.card.desktop.width;
        card.height = secondRoundGroupStyles.card.desktop.height;
      });
    }
    SecondGroupHelpers.positionCards(this);
    if (this.containerRefs) {
      this.containerRefs.forEach(({ cardContainer, nameContainer }, index) => {
        if (cardContainer && typeof cardContainer._setResponsive === 'function') {
          cardContainer._setResponsive(index, this.currentRound);
        }
        if (nameContainer && typeof nameContainer._setResponsive === 'function') {
          nameContainer._setResponsive(index, this.currentRound);
        }
      });
    }
  }

  async _initialize() {
    // Encerra qualquer fala que tenha sobrado da etapa anterior.
    AudioManager.stopSpeech();
    AudioManager.speechEnabled = false;
    SecondGroupHelpers.configureOnPointerLeave(this);

    await this._changeCardsStyles();
    // A tela pode ter sido trocada enquanto as imagens/estilos eram preparados.
    if (this.destroyed) return;
    this._addComponents();
    this._setResponsive();
  }

  async _changeCardsStyles() {
    this.cards = await SecondGroupHelpers.changeCardStyles(this.cards);
  }

  _addComponents() {
    this._addCards();
    this._addCardsContainers();
  }

  _addCards(numberOfCards = 2) {
    SecondGroupHelpers.updateSelectedCards(numberOfCards, this);
    SecondGroupHelpers.positionCards(this);
    SecondGroupHelpers.configureSelectedCards(this);
  }

  _addCardsContainers() {
    // Garante que todos os containers (card e name) antigos sejam destruídos.
    SecondGroupHelpers.destroyContainers(this);
    SecondGroupHelpers.updateSelectedNames(this);
    SecondGroupHelpers.createAndAddContainers(this);
  }

  destroy(options) {
    if (this._pendingAdvanceTimeout) {
      clearTimeout(this._pendingAdvanceTimeout);
      this._pendingAdvanceTimeout = null;
    }
    // Finaliza qualquer arrasto ainda ativo antes de destruir os objetos PIXI.
    (this.selectedCards || []).forEach((card) => {
      if (card?._dragMoveHandler && this.app?.stage) {
        this.app.stage.off('pointermove', card._dragMoveHandler);
        card._dragMoveHandler = null;
      }
      if (card?.dragging) {
        if (card.dragStart) card.position.set(card.dragStart.x, card.dragStart.y);
        card.dragging = false;
        card.data = null;
      }
    });
    if (this._handleViewPointerLeave && this.app?.view) {
      this.app.view.removeEventListener('pointerleave', this._handleViewPointerLeave);
      this._handleViewPointerLeave = null;
    }
    super.destroy(options);
  }

  _continueGame() {
    SecondGroupHelpers.continueGame(this);
  }
}
