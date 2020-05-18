import { checkExistence } from '../../helpers';
import { scaleToGameWidth } from '../../helpers';

export default class FlatButton extends Phaser.GameObjects.Container {
    constructor(config) {
        super(config.scene);

        this.config = config;
        checkExistence(config.scene, 'scene');
        checkExistence(config.key, 'key');


        this.scene = config.scene;
        this.back = this.scene.add.image(0, 0, config.key);
        this.add(this.back);


        if (config.text) {

            this.text1 = this.scene.add.text(0, 0, config.text, { color: 'black' });
            this.text1.setOrigin(0.5, 0.5);
            this.add(this.text1);
        }

        if (config.event) {
            this.back.setInteractive();
            this.back.on('pointerdown', this.pressed, this);
        }

        if (config.size === 'small') {
            scaleToGameWidth(this.back, 0.2)
        } else {
            scaleToGameWidth(this.back, 0.4)
        }

        this.scene.add.existing(this);
    }

    pressed() {
        emitter.emit(this.config.event);
    }
}