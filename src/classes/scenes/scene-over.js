import Phaser from 'phaser';
import { scaleToGameWidth } from '../../helpers';
import { onScene } from '../../state/event-bus';
import { EVENTS } from '../../constants';
import { GAME_WIDTH, GAME_HEIGHT } from '../../game-config';
import FlatButton from '../ui/flat-button';
import ScoreBox from '../components/score-box';

class SceneOver extends Phaser.Scene {
  constructor() {
    super('SceneOver');
  }

  preload() {
    this.load.image('buttonS', 'assets/ui/buttons/2/1.png');
    this.load.image('title', 'assets/img/title.png');
  }

  create() {
    this.title = this.add.image(0, 0, 'title');
    scaleToGameWidth(this.title, 0.7);
    this.title.x = GAME_WIDTH / 2;
    this.title.y = GAME_HEIGHT / 3;

    this.scoreBox = new ScoreBox({ scene: this });
    this.scoreBox.x = GAME_WIDTH / 2;
    this.scoreBox.y = GAME_HEIGHT / 3 + 100;
    this.scoreBox.finalScore();

    const btnStart = new FlatButton({ scene: this, key: 'buttonS', text: 'Play Again', event: EVENTS.START_GAME });
    btnStart.x = GAME_WIDTH / 2;
    btnStart.y = GAME_HEIGHT / 3 + 200;

    onScene(this, EVENTS.START_GAME, this.startGame, this);
  }

  startGame() {
    this.scene.start('SceneMain');
  }
}

export default SceneOver;
