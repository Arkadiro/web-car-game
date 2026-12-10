import { GAME_WIDTH, GAME_HEIGHT, LANE_LEFT, LANE_RIGHT } from '../../game-config';
import { emitter } from '../../state/event-bus';
import { EVENTS } from '../../constants';
import { model } from '../../state/model';

/**
 * Машина игрока: две полосы.
 * Управление: стрелки влево/вправо на клавиатуре
 * и тап по левой/правой половине экрана (тач/мышь).
 */
export class Player {
  constructor(scene) {
    this.scene = scene;
    this.sprite = scene.add.sprite(LANE_RIGHT, GAME_HEIGHT * 0.9, 'cars');

    this.scene.input.keyboard.on('keydown', this.changeLanes, this);
    this.scene.input.on('pointerdown', this.pointerDown, this);
  }

  changeLanes(e) {
    if (model.gameOver) {
      return;
    }

    if (e.key === 'ArrowRight') {
      this.moveTo(LANE_RIGHT);
    } else if (e.key === 'ArrowLeft') {
      this.moveTo(LANE_LEFT);
    }
  }

  pointerDown(pointer) {
    if (model.gameOver) {
      return;
    }

    // Тап по UI-элементу (кнопки звука, Stop) не должен менять полосу
    const hit = this.scene.input.hitTestPointer(pointer);
    if (hit && hit.length > 0) {
      return;
    }

    this.moveTo(pointer.x < GAME_WIDTH / 2 ? LANE_LEFT : LANE_RIGHT);
  }

  moveTo(x) {
    if (this.sprite.x === x) {
      return;
    }

    emitter.emit(EVENTS.PLAY_SOUND, 'whoosh');

    // Прерываем текущий твин — переключение полос перенаправляется мгновенно
    this.scene.tweens.killTweensOf(this.sprite);

    const direction = x > this.sprite.x ? 1 : -1;

    this.scene.tweens.add({
      targets: this.sprite,
      x: x,
      duration: 180,
      ease: 'Sine.easeInOut',
    });

    // Наклон корпуса в сторону движения
    this.scene.tweens.add({
      targets: this.sprite,
      angle: direction * 10,
      duration: 90,
      ease: 'Sine.easeInOut',
      yoyo: true,
    });
  }
}
