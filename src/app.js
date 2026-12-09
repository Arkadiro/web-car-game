import Phaser from 'phaser';
import SceneMain from './classes/scenes/scene-main';
import SceneTitle from './classes/scenes/scene-title';
import SceneOver from './classes/scenes/scene-over';
import Controller from './state/controller';
import { GAME_WIDTH, GAME_HEIGHT } from './game-config';

const config = {
  type: Phaser.AUTO,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  parent: 'app',
  scene: [SceneTitle, SceneMain, SceneOver]
};

new Phaser.Game(config);
new Controller();
