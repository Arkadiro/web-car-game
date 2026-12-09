import { onScene } from '../../state/event-bus';
import { EVENTS } from '../../constants';
import { model } from '../../state/model';

/**
 * Менеджер звуков сцены: фоновая музыка и эффекты по событию PLAY_SOUND.
 * Звуки кешируются, экземпляры переиспользуются (без утечки).
 */
export class MediaManager {
  constructor(config) {
    this.scene = config.scene;
    this.sounds = {};
    this.background = null;

    onScene(this.scene, EVENTS.PLAY_SOUND, this.playSound, this);
    onScene(this.scene, EVENTS.MUSIC_CHANGED, this.musicChanged, this);
  }

  musicChanged() {
    if (this.background) {
      if (model.musicOn) {
        this.background.play();
      } else {
        this.background.stop();
      }
    }
  }

  playSound(key) {
    if (!model.soundOn) {
      return;
    }
    if (!this.sounds[key]) {
      this.sounds[key] = this.scene.sound.add(key);
    }
    this.sounds[key].play();
  }

  setBackgroundMusic(key) {
    if (model.musicOn) {
      this.background = this.scene.sound.add(key, { volume: 0.5, loop: true });
      this.background.play();
    }
  }

  stopMusic() {
    if (this.background) {
      this.background.stop();
    }
  }
}
