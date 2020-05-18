import ToggleButton from './toggle-button';

export default class SoundButtons {
    constructor(config) {
        this.scene = config.scene;

        this.musicButton = new ToggleButton({ scene: this.scene, backKey: 'toggleBack', onIcon: 'musicOn', offIcon: 'musicOff', event: enums.TOGGLE_MUSIC });
        this.sfxButton = new ToggleButton({ scene: this.scene, backKey: 'toggleBack', onIcon: 'sfxOn', offIcon: 'sfxOff', event: enums.TOGGLE_SOUND });

        this.musicButton.y = this.musicButton.height;
        this.musicButton.x = this.musicButton.width+12;

        this.sfxButton.x = window.game.config.width-this.sfxButton.width-12;
        this.sfxButton.y = this.musicButton.y;

        this.sfxButton.setScrollFactor(0);
        this.musicButton.setScrollFactor(0);

        this.scene.add.existing(this);

        if (!model.musicOn) {
            this.musicButton.toggle();
        }

        if (!model.soundOn) {
            this.sfxButton.toggle();
        }
    }

}