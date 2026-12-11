import Phaser from 'phaser';
import { scaleToGameWidth } from '../../helpers';
import { emitter } from '../../state/event-bus';

export default class ToggleButton extends Phaser.GameObjects.Container {
  constructor(config) {
    super(config.scene);
    this.scene = config.scene;

    this.back = this.scene.add.image(0, 0, config.backKey);
    this.onIcon = this.scene.add.image(0, 0, config.onIcon);
    this.offIcon = this.scene.add.image(0, 0, config.offIcon);

    scaleToGameWidth(this.back, 0.1);
    scaleToGameWidth(this.onIcon, 0.05);
    scaleToGameWidth(this.offIcon, 0.05);

    this.add(this.back);
    this.add(this.onIcon);
    this.add(this.offIcon);

    this.value = config.value !== undefined ? config.value : true;
    this.event = config.event;

    this.setVisualValue(this.value);

    this.back.setInteractive();
    this.back.on('pointerdown', this.toggle, this);

    if (config.x) {
      this.x = config.x;
    }

    if (config.y) {
      this.y = config.y;
    }

    this.setSize(this.back.displayWidth, this.back.displayHeight);
    this.scene.add.existing(this);
  }

  toggle() {
    this.setVisualValue(!this.value);

    // Кнопка только сообщает о переключении; модель обновит Controller.
    if (this.event) {
      emitter.emit(this.event, this.value);
    }
  }

  /** Обновляет только иконки, без побочных эффектов. */
  setVisualValue(value) {
    this.value = value;
    this.onIcon.visible = value;
    this.offIcon.visible = !value;
  }
}
