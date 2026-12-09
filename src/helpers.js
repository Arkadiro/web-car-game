import { GAME_WIDTH, GAME_HEIGHT } from './game-config';

const middle = (obj) => {
  obj.x = GAME_WIDTH / 2;
  obj.y = GAME_HEIGHT / 2;
};

const scaleToGameWidth = (obj, per) => {
  obj.displayWidth = GAME_WIDTH * per;
  obj.scaleY = obj.scaleX;
};

const center = (obj) => {
  obj.x = GAME_WIDTH / 2;
};

const changeImageCenter = (img) => img.setOrigin(0, 0);

const checkExistence = (obj, title) => {
  if (!obj) {
    console.log('missing: ' + title);
  }
};

export {
  middle,
  center,
  changeImageCenter,
  scaleToGameWidth,
  checkExistence
}
