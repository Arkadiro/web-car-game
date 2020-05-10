import Phaser from 'phaser';
import SceneMain from './scene-main';

var game;

const config = {
  type: Phaser.AUTO,
  width: 480,
  height: 640,
  parent: 'app',
  scene: [SceneMain]
};

window.onload = () => {
  game = new Phaser.Game(config);
}