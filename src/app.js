import Phaser from 'phaser';
import SceneMain from './classes/scenes/scene-main';
import SceneTitle from './classes/scenes/scene-title';
import SceneOver from './classes/scenes/scene-over';
import {Constants} from './constants';
import { Model } from './classes/model-controller/model';
import Controller from './classes/model-controller/controller';

const config = {
  type: Phaser.AUTO,
  width: 480,
  height: 640,
  parent: 'app',
  scene: [...[], SceneTitle, SceneMain, SceneOver]
};

window.onload = () => {
  window.game = new Phaser.Game(config);
  window.enums = new Constants();
  window.model = new Model();
  window.emitter = new Phaser.Events.EventEmitter();
  //window.controller = new Controller();


  const head = document.getElementsByTagName('head');
  head[0].insertAdjacentHTML('beforeend', addStyles());
}

function addStyles() {
  return `
    <style>
      *, html, body {
        margin:0;
        padding:0;
        width:480;
        height:640;
      }
    </style>
  `
}