# Game Cars 🏁

Вертикальная гоночная аркада на Phaser 3. Уворачивайся от полиции, конусов и барьеров!

## Требования

- Node.js 18+

## Запуск (разработка)

```bash
npm install
npm run dev
```

Открой http://localhost:5500 — изменения в `src/` подхватываются автоматически (hot reload).

## Прод-сборка

```bash
npm run build
```

Готовая игра лежит в `dist/` (bundle + ассеты) — открой через любой статический сервер, например:

```bash
python3 -m http.server 8080 --directory dist
```

## Управление

- **← / →** — смена полосы

## Структура

```
public/           ассеты и шаблон index.html (источники)
src/
  app.js          точка входа: конфиг Phaser + Controller
  game-config.js  геометрия игры (размеры экрана, полосы)
  constants.js    имена событий (EVENTS)
  helpers.js      утилиты позиционирования
  state/          event-bus (ширина событий), model, controller
  classes/
    scenes/       SceneTitle → SceneMain → SceneOver
    game/         Road, Player, Obstacles (игровая логика)
    components/   ScoreBox
    ui/           FlatButton, ToggleButton, SoundButtons
    util/         MediaManager, Collision
```
