import Phaser from 'phaser';
import SceneMain from './classes/scenes/scene-main';
import SceneTitle from './classes/scenes/scene-title';
import SceneOver from './classes/scenes/scene-over';
import Controller from './state/controller';
import { GAME_WIDTH, GAME_HEIGHT } from './game-config';

const config = {
  type: Phaser.AUTO,
  parent: 'app',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  scene: [SceneTitle, SceneMain, SceneOver]
};

new Phaser.Game(config);
new Controller();
