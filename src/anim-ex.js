import Phaser from 'phaser';
import {middle, changeImageCenter} from './helpers';

class SceneMain extends Phaser.Scene {
  constructor() {
    super('SceneMain');
    this.position = 2;
  }
  preload() {
    //this.load.image('face', 'assets/img/face.png');
    this.load.spritesheet('char', 'assets/img/boy.png', {frameWidth: 120, frameHeight: 200});
  }
  create() {
    //this.face = this.add.image(middle(this.game.config.width), middle(this.game.config.height), 'face');
    //changeImageCenter(this.face);

    this.char = this.add.sprite(middle(this.game.config.width), middle(this.game.config.height), 'char');
    this.anims.create({
      key: 'walk',
      frames: this.anims.generateFrameNames('char'),
      frameRate: 8,
      repeat: -1
    });
    this.char.play('walk');

    this.tweens.add({
      targets: this.char,
      duration: 1000,
      x: this.game.config.width,
      onComplete: this.onCompleteHandler.bind(this)
    });

    console.log(this);
  }
  update() {
    // if (this.char.x >= this.game.config.width) {
    //   this.position = -2
    //   this.char.setFlipX(180);
    //   this.char.x = this.game.config.width -1;
    // }
    // if (this.char.x <= 0) {
    //   this.position = 2;
    //   this.char.resetFlip();
    //   this.char.x = 0;
    // }
    // this.char.x+=this.position;
  }

  onCompleteHandler(tween, targets) {
    const char = targets[0];
    this.position = -2
    char.setFlipX(180);
    char.x = this.game.config.width -1;
  }
}

export default SceneMain;