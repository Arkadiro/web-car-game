import { GAME_HEIGHT, LANE_LEFT, LANE_RIGHT, V_SPACE } from '../../game-config';
import { emitter } from '../../state/event-bus';
import { EVENTS } from '../../constants';
import { model } from '../../state/model';
import { Collision } from '../util/collision';

const OBSTACLE_TYPES = [
  { title: 'police1', speed: 10 },
  { title: 'police2', speed: 10 },
  { title: 'cone', speed: 20 },
  { title: 'barrier', speed: 20 },
];

/**
 * Препятствия: спавн сверху, движение вниз, столкновение с игроком,
 * начисление очков за пройденное препятствие.
 */
export class Obstacles {
  constructor(scene, player) {
    this.scene = scene;
    this.player = player;
    this.object = null;

    this.spawn();
  }

  spawn() {
    const index = Math.floor(Math.random() * OBSTACLE_TYPES.length);
    const { title, speed } = OBSTACLE_TYPES[index];

    this.object = this.scene.add.sprite(LANE_LEFT, 0, title);
    this.object.speed = speed;
    if (Math.random() < 0.5) {
      this.object.x = LANE_RIGHT;
    }
  }

  move() {
    this.object.y += V_SPACE / this.object.speed;

    if (Collision.checkCollide(this.player.sprite, this.object)) {
      this.crash();
      return;
    }

    if (this.object.y > GAME_HEIGHT) {
      emitter.emit(EVENTS.UP_POINTS, 1);
      this.object.destroy();
      this.spawn();
    }
  }

  crash() {
    emitter.emit(EVENTS.PLAY_SOUND, 'boom');
    model.gameOver = true;

    this.scene.tweens.add({
      targets: this.player.sprite,
      duration: 1000,
      y: GAME_HEIGHT,
      angle: -270,
    });

    this.scene.time.addEvent({
      delay: 3000,
      callback: this.scene.gameOver,
      callbackScope: this.scene,
      loop: false,
    });
  }
}
