import Phaser from 'phaser';
import { scaleToGameWidth } from '../helpers';
import { Collision } from './util/collision';

export class Road extends Phaser.GameObjects.Container {
    constructor(config) {

        super(config.scene);
        this.scene = config.scene;
        this.back = this.scene.add.image(0,0, 'road');
        this.add(this.back);
        this.scene.add.existing(this);
        
        // this.back.displayWidth = game.config.width*.5;
        // this.back.scaleY = this.back.scaleX;
        scaleToGameWidth(this.back, .5)

        this.setSize(this.back.displayWidth, game.config.height);

        this.lineGroup = this.scene.add.group();

        this.countLines = 0;

        //add car
        this.car = this.scene.add.sprite(this.displayWidth/4, game.config.height*.9, 'cars');
        this.add(this.car);

        //add click
        this.back.setInteractive();
        this.scene.input.keyboard.on('keydown', this.changeLanes, this);
        this.addObject();

    }

    changeLanes(e) {
        if (model.gameOver) {
            return;
        }

        emitter.emit(enums.PLAY_SOUND, 'whoosh');
        if (e.key === 'ArrowRight') {
            this.car.x = this.displayWidth / 4;
        } else if (e.key === 'ArrowLeft'){
            this.car.x = -this.displayWidth / 4;
        }
    }

    addObject() {
        const objects = [
            {title:'police1', speed:10},
            {title:'police2', speed:10},
            {title:'cone', speed:20},
            {title:'barrier', speed:20}
        ];
        const index = Math.floor(Math.random()*4);
        const key = objects[index].title;
        const speed = objects[index].speed;
        this.object = this.scene.add.sprite(-this.displayWidth / 4, 0, key);
        this.object.speed = speed;
        const lane = Math.random()*100;
        if (lane < 50) {
            this.object.x = this.displayWidth / 4;
        }
        this.add(this.object);
    }

    goGameOver() {
        this.scene.scene.mediaManager.background.stop();
        this.scene.start('SceneOver');
    }

    moveObject() {
        if (model.gameOver) {
            return;
        }

        this.object.y += this.vSpace / this.object.speed;

        if (Collision.checkCollide(this.car, this.object)){
            emitter.emit(enums.PLAY_SOUND, 'boom');
            model.gameOver = true;
            this.scene.tweens.add({
                targets: this.car,
                duration: 1000,
                y: window.game.config.height,
                angle: -270
              });
            this.scene.time.addEvent({delay:3000, callback: this.goGameOver, callbackScope: this.scene, loop:false})
        }

        if (this.object.y > game.config.height) {
            emitter.emit(enums.UP_POINTS, 1)
            this.object.destroy();
            this.addObject();
        }
    }

    makeLines() {
        this.vSpace = this.displayHeight / 10;

        let i = 0;
        while (i < 20) {
            const line = this.scene.add.image(this.x, this.vSpace*i, 'line');
            line.startPosition = line.y;
            this.lineGroup.add(line);
            i++;
        }
    }

    moveLines() {
        
        if (model.gameOver) {
            return;
        }
        this.lineGroup.children.iterate((child) => {
            child.y+=this.vSpace / 20;
        });
        this.countLines++;
        if (this.countLines == 20) {
            this.countLines = 0;
            this.lineGroup.children.iterate((child) => {
                child.y = child.startPosition;
            });
           
        }

    }
}
