export class Model {
    constructor() {
        this._score = 0;
        this.soundOn = true;
        this._musicOn = true;
        this.gameOver = false;
    }

    set score(val) {
        this._score = val;
        emitter.emit(enums.SCORE_UPDATED)
    }

    get score() {
        return this._score;
    }

    set musicOn(val) {
        this._musicOn = val;
        emitter.emit(enums.MUSIC_CHANGED);
    }

    get musicOn() {
        return this._musicOn;
    }
}