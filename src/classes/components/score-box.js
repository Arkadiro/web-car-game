export default class ScoreBox extends Phaser.GameObjects.Container {
    constructor(config) {
        super(config.scene);
        this.scene = config.scene;

        this.text1 = this.scene.add.text(0,0,'Score:0', { fontSize: '26px'});
        this.text1.setOrigin(0.5, 0.5);
        this.add(this.text1);

        this.scene.add.existing(this);

        emitter.on(enums.SCORE_UPDATED, this.scoreUpdated, this);
    }

    finalScore() {
        this.text1.setText('Score: '+model.score);
    }

    scoreUpdated() {
        this.text1.setText(+model.score);
    }
}