const changeImageCenter = (img) => img.setOrigin(0,0);

const middle = (obj) => {
    obj.x = game.config.width / 2;
    obj.y = game.config.height / 2;
};

const scaleToGameWidth = (obj, per) => {
    obj.displayWidth = game.config.width*per;
    obj.scaleY = obj.scaleX;
};

const center = (obj) => {
    obj.x = game.config.width / 2;
};

const checkExistence = (obj, title) => {
    if(!obj) {
        console.log('missing: '+title);
    }
};

const stopGame = (gameOver) => {
    if (gameOver) {
        return;
    }
}

export {
    middle,
    center,
    changeImageCenter,
    scaleToGameWidth,
    checkExistence,
    stopGame
}