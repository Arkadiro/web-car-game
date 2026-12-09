import { GAME_WIDTH, GAME_HEIGHT, V_SPACE } from '../../game-config';

/**
 * Дорога: статичный фон + движущаяся разметка, создающая иллюзию прокрутки.
 */
export class Road {
  constructor(scene) {
    this.scene = scene;

    this.back = scene.add.image(GAME_WIDTH / 2, 0, 'road');
    this.back.displayWidth = GAME_WIDTH * 0.5;
    this.back.scaleY = this.back.scaleX;

    this.lines = [];
    this.countLines = 0;
    this.vSpace = V_SPACE;

    this.makeLines();
  }

  makeLines() {
    let i = 0;
    while (i < 20) {
      const line = this.scene.add.image(GAME_WIDTH / 2, this.vSpace * i, 'line');
      line.startPosition = line.y;
      this.lines.push(line);
      i++;
    }
  }

  moveLines() {
    this.lines.forEach((line) => {
      line.y += this.vSpace / 20;
    });

    this.countLines++;
    if (this.countLines === 20) {
      this.countLines = 0;
      this.lines.forEach((line) => {
        line.y = line.startPosition;
      });
    }
  }
}
