export class MediaManager {
    constructor(config) {
        this.scene = config.scene;
        emitter.on(enums.PLAY_SOUND, this.playSound, this);
        emitter.on(enums.MUSIC_CHANGED, this.musicChanged, this)
    }

    musicChanged() {
        if (this.background) {

            !model.musicOn ? this.background.stop() : this.background.play();
        }
    }

    playSound(key) {
        if (model.soundOn) {
            const sound = this.scene.sound.add(key);
            sound.play();
        }
    }

    setBackgroundMusic(key) {
        if (model.musicOn) {
            this.background = this.scene.sound.add(key, {volume: .5, loop: true});
            this.background.play();
        }
    }
    stopMusic() {
        this.background.stop();
    }
}