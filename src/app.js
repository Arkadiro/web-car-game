import Phaser from 'phaser';
import SceneMain from './classes/scenes/scene-main';
import SceneTitle from './classes/scenes/scene-title';
import SceneOver from './classes/scenes/scene-over';
import {Constants} from './constants';
import { Model } from './classes/model-controller/model';

const config = {
  type: Phaser.AUTO,
  width: 480,
  height: 640,
  parent: 'app',
  scene: [SceneTitle, SceneMain, SceneOver]
};

window.onload = () => {
  window.game = new Phaser.Game(config);
  window.enums = new Constants();
  window.model = new Model();
  window.emitter = new Phaser.Events.EventEmitter();
};
