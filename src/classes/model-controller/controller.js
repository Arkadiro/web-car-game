//import enums from '../../constants';

export default class Controller {
    constructor() {
        emitter.on(enums.SET_SCORE, this.setScore);
        emitter.on(enums.UP_POINTS, this.upPoints);
        emitter.on(enums.TOGGLE_SOUND, this.toggleSound);
        emitter.on(enums.TOGGLE_MUSIC, this.toggleMusic);
    }

    setScore(score) {
        model.score = score;
    }

    upPoints(points) {
        let score = model.score;
        score += points;
        model.score = score;
    }

    toggleSound(val) {
        model.soundOn = val;
    }

    toggleMusic(val) {
        model.musicOn = val;
    }
}