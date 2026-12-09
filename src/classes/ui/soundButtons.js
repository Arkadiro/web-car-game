import ToggleButton from './toggle-button';
import { model } from '../../state/model';
import { EVENTS } from '../../constants';
import { GAME_WIDTH } from '../../game-config';

export default class SoundButtons {
  constructor(config) {
    this.scene = config.scene;

    this.musicButton = new ToggleButton({ scene: this.scene, backKey: 'toggleBack', onIcon: 'musicOn', offIcon: 'musicOff', event: EVENTS.TOGGLE_MUSIC });
    this.sfxButton = new ToggleButton({ scene: this.scene, backKey: 'toggleBack', onIcon: 'sfxOn', offIcon: 'sfxOff', event: EVENTS.TOGGLE_SOUND });

    this.musicButton.y = this.musicButton.height;
    this.musicButton.x = this.musicButton.width + 12;

    this.sfxButton.x = GAME_WIDTH - this.sfxButton.width - 12;
    this.sfxButton.y = this.musicButton.y;

    this.sfxButton.setScrollFactor(0);
    this.musicButton.setScrollFactor(0);

    // Синхронизируем иконки с текущим состоянием модели (без эмитов)
    this.musicButton.setVisualValue(model.musicOn);
    this.sfxButton.setVisualValue(model.soundOn);
  }
}
