import Phaser from 'phaser';
import { scaleToGameWidth } from '../../helpers';
import FlatButton from '../ui/flat-button';

class SceneTitle extends Phaser.Scene {
  constructor() {
    super('SceneTitle');
    this.position = 2;
  }

  preload() {
    this.load.image('buttonS', 'assets/ui/buttons/2/3.png')
    this.load.image('title', 'assets/img/title.png');
  }

  create() {
    
    this.title = this.add.image(0, 0, 'title');
    scaleToGameWidth(this.title, 0.7)
    this.title.x = this.game.config.width / 2;
    this.title.y = this.game.config.height / 3;

    const btnStart = new FlatButton({ scene: this, key: 'buttonS', text: 'start', event: 'start_game' });
    btnStart.x = this.game.config.width / 2;
    btnStart.y = this.game.config.height / 2 + 100;
    
    emitter.on('start_game', this.startGame, this);
  }

  startGame() {
    this.scene.start('SceneMain');
  }
}

export default SceneTitle;