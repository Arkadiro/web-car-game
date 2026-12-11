import Phaser from 'phaser';
import { Road } from '../game/road';
import { Player } from '../game/player';
import { Obstacles } from '../game/obstacles';
import ScoreBox from '../components/score-box';
import FlatButton from '../ui/flat-button';
import { MediaManager } from '../util/media-manager';
import SoundButtons from '../ui/soundButtons';
import { emitter, onScene } from '../../state/event-bus';
import { EVENTS } from '../../constants';
import { model } from '../../state/model';

class SceneMain extends Phaser.Scene {
  constructor() {
    super('SceneMain');
  }

  preload() {
    this.load.image('road', 'assets/img/road.jpg');
    this.load.image('line', 'assets/img/line.png');
    this.load.spritesheet('cars', 'assets/img/cars.png', { frameWidth: 60, frameHeight: 126 });
    this.load.image('police1', 'assets/img/police1.png');
    this.load.image('police2', 'assets/img/police2.png');
    this.load.image('cone', 'assets/img/cone.png');
    this.load.image('barrier', 'assets/img/barrier.png');
    this.load.image('button1', 'assets/ui/buttons/2/1.png');

    this.load.audio('cat', ['assets/audio/meow.mp3', 'assets/audio/meow.ogg']);
    this.load.audio('backgroundmsc', ['assets/audio/random-race.mp3', 'assets/audio/random-race.ogg']);
    this.load.audio('whoosh', ['assets/audio/whoosh.mp3', 'assets/audio/whoosh.ogg']);
    this.load.audio('boom', ['assets/audio/boom.mp3', 'assets/audio/boom.ogg']);

    this.load.image('toggleBack', 'assets/toggles/1.png');
    this.load.image('sfxOff', 'assets/icons/sfx_off.png');
    this.load.image('sfxOn', 'assets/icons/sfx_on.png');
    this.load.image('musicOn', 'assets/icons/music_on.png');
    this.load.image('musicOff', 'assets/icons/music_off.png');
  }

  create() {
    // Сброс состояния партии ДО создания игровых объектов:
    // spawn() в конструкторе Obstacles проверяет model.gameOver
    model.reset();

    this.mediaManager = new MediaManager({ scene: this });
    this.mediaManager.setBackgroundMusic('backgroundmsc');

    this.soundButtons = new SoundButtons({ scene: this });

    this.road = new Road(this);
    this.player = new Player(this);
    this.obstacles = new Obstacles(this, this.player);

    this.scoreBox = new ScoreBox({ scene: this });
    this.scoreBox.x = 60;
    this.scoreBox.y = 100;

    this.stopButton = new FlatButton({ scene: this, key: 'button1', text: 'Stop', event: EVENTS.BUTTON_PRESSED, size: 'small' });
    this.stopButton.x = 60;
    this.stopButton.y = 150;

    onScene(this, EVENTS.BUTTON_PRESSED, this.stopGame, this);
  }

  update() {
    if (model.gameOver) {
      return;
    }
    const factor = model.speedFactor;
    this.road.moveLines(factor);
    this.obstacles.move();
  }

  /** Завершение игры по кнопке Stop. */
  stopGame() {
    emitter.emit(EVENTS.PLAY_SOUND, 'whoosh');
    this.scene.start('SceneOver');
    this.mediaManager.stopMusic();
  }

  /** Завершение игры после столкновения. */
  gameOver() {
    this.mediaManager.stopMusic();
    this.scene.start('SceneOver');
  }
}

export default SceneMain;
