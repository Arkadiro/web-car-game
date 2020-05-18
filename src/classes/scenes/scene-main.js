import Phaser from 'phaser';
import { center } from '../../helpers';
import { Road } from '../road';
import ScoreBox from '../components/score-box';
import FlatButton from '../ui/flat-button';
import { MediaManager } from '../util/media-manager';
import SoundButtons from '../ui/soundButtons';
import Controller from '../model-controller/controller';
import { Model } from '../model-controller/model';

class SceneMain extends Phaser.Scene {
  constructor() {
    super('SceneMain');
    this.position = 2;
  }

  preload() {
    this.load.image('road', 'assets/img/road.jpg');
    this.load.image('line', 'assets/img/line.png');
    this.load.spritesheet('cars', 'assets/img/cars.png', { frameWidth: 60, frameHeight: 126 });
    this.load.image('police1', 'assets/img/police1.png');
    this.load.image('police2', 'assets/img/police2.png');
    this.load.image('cone', 'assets/img/cone.png');
    this.load.image('barrier', 'assets/img/barrier.png');
    this.load.image('button1', 'assets/ui/buttons/2/1.png')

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

    window.emitter = new Phaser.Events.EventEmitter();
    window.model = new Model();
    window.controller = new Controller();

    this.mediaManager = new MediaManager({ scene: this });
    this.mediaManager.setBackgroundMusic('backgroundmsc');
    
    const soundButtons = new SoundButtons({scene: this});
  

    this.road = new Road({ scene: this });
    center(this.road);
    this.road.makeLines();

    this.scoreB = new ScoreBox({ scene: this });
    this.scoreB.x = 60;
    this.scoreB.y = 100;

    this.flatButton = new FlatButton({ scene: this, key: 'button1', text: 'Stop', event: 'button_pressed', size: 'small' });
    this.flatButton.x = 60;
    this.flatButton.y = 150;

    emitter.on('button_pressed', this.stopGame, this);

    model.score = 100;
  }

  update() {
    this.road.moveLines();
    this.road.moveObject();
  }

  stopGame() {
    emitter.emit(enums.PLAY_SOUND, 'whoosh');
    this.scene.start('SceneOver');
    this.mediaManager.stopMusic();
  }
}

export default SceneMain;