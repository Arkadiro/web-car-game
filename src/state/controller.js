import { emitter } from './event-bus';
import { EVENTS } from '../constants';
import { model } from './model';

/**
 * Единственный экземпляр создаётся в app.js.
 * Все изменения модели проходят через события шины.
 */
export default class Controller {
  constructor() {
    emitter.on(EVENTS.SET_SCORE, this.setScore);
    emitter.on(EVENTS.UP_POINTS, this.upPoints);
    emitter.on(EVENTS.TOGGLE_SOUND, this.toggleSound);
    emitter.on(EVENTS.TOGGLE_MUSIC, this.toggleMusic);
  }

  setScore(score) {
    model.score = score;
  }

  upPoints(points) {
    model.score += points;
  }

  toggleSound(val) {
    model.soundOn = val;
  }

  toggleMusic(val) {
    model.musicOn = val;
  }
}
