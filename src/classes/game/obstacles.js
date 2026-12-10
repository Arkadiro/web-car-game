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

// Спавн начинается за верхней границей экрана
const SPAWN_Y = -80;

// «Окно» из пары препятствий: сдвиг по вертикали между полосами.
// Масштабируется с фактором скорости — время на реакцию остаётся тем же.
const PAIR_CHANCE = 0.35;
const PAIR_OFFSET_MIN = 170;
const PAIR_OFFSET_MAX = 240;

// Интервал спавна: сжимается с ростом счёта (мс)
const SPAWN_INTERVAL_START = 1800;
const SPAWN_INTERVAL_MIN = 650;
const SPAWN_INTERVAL_PER_POINT = 12;

// Максимум препятствий на экране одновременно
const MAX_OBSTACLES = 2;

/**
 * Препятствия: очередь спавна по таймеру (не более MAX_OBSTACLES
 * на экране одновременно), движение вниз со скоростью, растущей
 * вместе со счётом, «окна» из пар препятствий, столкновение
 * с игроком и начисление очков.
 */
export class Obstacles {
  constructor(scene, player) {
    this.scene = scene;
    this.player = player;
    this.obstacles = [];

    this.spawn();
  }

  spawn() {
    if (model.gameOver) {
      return;
    }

    // Пара требует два свободных слота; если место только под одно —
    // деградируем до одиночного. Экран полон — пропускаем, но таймер ниже
    // всё равно перепланируется, цепочка спавна не умирает.
    const free = MAX_OBSTACLES - this.obstacles.length;
    if (free >= 2 && Math.random() < PAIR_CHANCE) {
      this.spawnPair();
    } else if (free >= 1) {
      this.spawnSingle();
    }

    this.scene.time.addEvent({
      delay: this.spawnInterval(),
      callback: this.spawn,
      callbackScope: this,
      loop: false,
    });
  }

  /** Одиночное препятствие в случайной полосе. */
  spawnSingle() {
    this.add(this.randomType(), Math.random() < 0.5 ? LANE_LEFT : LANE_RIGHT, SPAWN_Y);
  }

  /**
   * Пара препятствий одного типа в обеих полосах со сдвигом по вертикали:
   * ведущее надо пропустить, а затем успеть перестроиться в его полосу
   * до прихода второго. Тип общий — иначе разные скорости закрыли бы «окно».
   */
  spawnPair() {
    const type = this.randomType();
    const offset =
      (PAIR_OFFSET_MIN + Math.random() * (PAIR_OFFSET_MAX - PAIR_OFFSET_MIN)) *
      model.speedFactor;

    const leadLane = Math.random() < 0.5 ? LANE_LEFT : LANE_RIGHT;
    const secondLane = leadLane === LANE_LEFT ? LANE_RIGHT : LANE_LEFT;

    this.add(type, leadLane, SPAWN_Y);
    this.add(type, secondLane, SPAWN_Y + offset);
  }

  randomType() {
    return OBSTACLE_TYPES[Math.floor(Math.random() * OBSTACLE_TYPES.length)];
  }

  add({ title, speed }, lane, y) {
    const sprite = this.scene.add.sprite(lane, y, title);
    sprite.speed = speed;
    this.obstacles.push(sprite);
  }

  spawnInterval() {
    return Math.max(
      SPAWN_INTERVAL_START - model.score * SPAWN_INTERVAL_PER_POINT,
      SPAWN_INTERVAL_MIN
    );
  }

  move() {
    const factor = model.speedFactor;

    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const obstacle = this.obstacles[i];
      obstacle.y += (V_SPACE / obstacle.speed) * factor;

      if (Collision.checkCollide(this.player.sprite, obstacle)) {
        this.crash();
        return;
      }

      if (obstacle.y > GAME_HEIGHT) {
        obstacle.destroy();
        this.obstacles.splice(i, 1);
        emitter.emit(EVENTS.UP_POINTS, 1);
      }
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
