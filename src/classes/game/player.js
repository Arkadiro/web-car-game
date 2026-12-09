import { GAME_WIDTH, GAME_HEIGHT, LANE_LEFT, LANE_RIGHT } from '../../game-config';
import { emitter } from '../../state/event-bus';
import { EVENTS } from '../../constants';
import { model } from '../../state/model';

/**
 * Машина игрока: две полосы, переключение стрелками влево/вправо.
 */
export class Player {
  constructor(scene) {
    this.scene = scene;
    this.sprite = scene.add.sprite(LANE_RIGHT, GAME_HEIGHT * 0.9, 'cars');

    this.scene.input.keyboard.on('keydown', this.changeLanes, this);
  }

  changeLanes(e) {
    if (model.gameOver) {
      return;
    }

    emitter.emit(EVENTS.PLAY_SOUND, 'whoosh');
    if (e.key === 'ArrowRight') {
      this.sprite.x = LANE_RIGHT;
    } else if (e.key === 'ArrowLeft') {
      this.sprite.x = LANE_LEFT;
    }
  }
}
