import Phaser from 'phaser';
import { onScene } from '../../state/event-bus';
import { EVENTS } from '../../constants';
import { model } from '../../state/model';

export default class ScoreBox extends Phaser.GameObjects.Container {
  constructor(config) {
    super(config.scene);
    this.scene = config.scene;

    this.text1 = this.scene.add.text(0, 0, 'Score:0', { fontSize: '26px' });
    this.text1.setOrigin(0.5, 0.5);
    this.add(this.text1);

    this.scene.add.existing(this);

    onScene(this.scene, EVENTS.SCORE_UPDATED, this.scoreUpdated, this);
  }

  finalScore() {
    this.text1.setText('Score: ' + model.score);
  }

  scoreUpdated() {
    this.text1.setText(+model.score); // FIXME: теряется префикс 'Score:' (баг №3 из ревью)
  }
}
