import { emitter } from './event-bus';
import { EVENTS } from '../constants';

export class Model {
  constructor() {
    this._score = 0;
    this.soundOn = true;
    this._musicOn = true;
    this.gameOver = false;
  }

  /**
   * Сброс состояния к началу игры: счёт и флаг окончания.
   * Настройки звука и музыки сохраняются между партиями.
   */
  reset() {
    this._score = 0;
    this.gameOver = false;
  }

  set score(val) {
    this._score = val;
    emitter.emit(EVENTS.SCORE_UPDATED);
  }

  get score() {
    return this._score;
  }

  set musicOn(val) {
    this._musicOn = val;
    emitter.emit(EVENTS.MUSIC_CHANGED);
  }

  get musicOn() {
    return this._musicOn;
  }
}

// Единственный экземпляр модели на всё приложение (вместо window.model)
export const model = new Model();
