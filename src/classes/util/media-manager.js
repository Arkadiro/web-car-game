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
    this.backgroundKey = null;

    onScene(this.scene, EVENTS.PLAY_SOUND, this.playSound, this);
    onScene(this.scene, EVENTS.MUSIC_CHANGED, this.musicChanged, this);
  }

  musicChanged() {
    if (!model.musicOn) {
      this.stopMusic();
      return;
    }

    // Лениво создаём фоновую музыку: её могло не быть,
    // если на старте сцены музыка была выключена
    if (!this.background && this.backgroundKey) {
      this.background = this.scene.sound.add(this.backgroundKey, { volume: 0.5, loop: true });
    }
    if (this.background) {
      this.background.play();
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
    this.backgroundKey = key;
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
