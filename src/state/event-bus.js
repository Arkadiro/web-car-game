import Phaser from 'phaser';

// Единственная шина событий приложения (вместо window.emitter)
export const emitter = new Phaser.Events.EventEmitter();

/**
 * Подписка на событие шины с автоматической отпиской при остановке сцены.
 * Использовать для всех слушателей, живущих внутри сцены, —
 * иначе после рестарта сцены слушатели будут накапливаться.
 */
export function onScene(scene, event, handler, scope) {
  emitter.on(event, handler, scope);
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
    emitter.off(event, handler, scope);
  });
}
