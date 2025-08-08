import {Application, Assets, Sprite} from '/pixi.mjs';

(async () => {
  const app = new Application();
  await app.init({background: '#1099bb', resizeTo: window});
  app.canvas.style.position = 'absolute';
  document.body.appendChild(app.canvas);

  const sawmill = await Assets.load('houses/sawmill.png');
  const sawmill_1log = await Assets.load('houses/sawmill_1log.png');
  const sawmill_2logs = await Assets.load('houses/sawmill_2logs.png');
  const sawmill_3logs = await Assets.load('houses/sawmill_3logs.png');
  const sawmill_4logs = await Assets.load('houses/sawmill_4logs.png');
  const sawmill_5logs = await Assets.load('houses/sawmill_5logs.png');
  
  const sawmill_1plank = await Assets.load('houses/sawmill_1plank.png');
  const sawmill_2planks = await Assets.load('houses/sawmill_2planks.png');
  const sawmill_3planks = await Assets.load('houses/sawmill_3planks.png');
  const sawmill_4planks = await Assets.load('houses/sawmill_4planks.png');
  const sawmill_5planks = await Assets.load('houses/sawmill_5planks.png');

  let x = app.screen.width / 2
  let y = app.screen.height / 2

  const sawmill1 = new Sprite(sawmill);
  const sawmill1_1log = new Sprite(sawmill_1log);
  const sawmill1_2logs = new Sprite(sawmill_2logs);
  const sawmill1_3logs = new Sprite(sawmill_3logs);
  const sawmill1_4logs = new Sprite(sawmill_4logs);
  const sawmill1_5logs = new Sprite(sawmill_5logs);

  const sawmill1_1plank = new Sprite(sawmill_1plank);
  const sawmill1_2planks = new Sprite(sawmill_2planks);
  const sawmill1_3planks = new Sprite(sawmill_3planks);
  const sawmill1_4planks = new Sprite(sawmill_4planks);
  const sawmill1_5planks = new Sprite(sawmill_5planks);

  sawmill1.x = x - 71
  sawmill1.y = y - 64

  sawmill1_1log.x = x - 62
  sawmill1_1log.y = y - 12
  sawmill1_2logs.x = x - 62
  sawmill1_2logs.y = y - 12
  sawmill1_3logs.x = x - 62
  sawmill1_3logs.y = y - 12
  sawmill1_4logs.x = x - 62
  sawmill1_4logs.y = y - 12
  sawmill1_5logs.x = x - 62
  sawmill1_5logs.y = y - 15
  sawmill1_1plank.x = x - 20
  sawmill1_1plank.y = y - 16
  sawmill1_2planks.x = x - 34
  sawmill1_2planks.y = y - 21
  sawmill1_3planks.x = x - 38
  sawmill1_3planks.y = y - 24
  sawmill1_4planks.x = x - 38
  sawmill1_4planks.y = y - 24
  sawmill1_5planks.x = x - 38
  sawmill1_5planks.y = y - 26

  app.stage.addChild(sawmill1);
  app.stage.addChild(sawmill1_5logs);
  app.stage.addChild(sawmill1_5planks);

   // app.ticker.add((time) => {
   //   bunny.rotation += 0.1 * time.deltaTime;
   // });

  // let elapsed = 0.0
  // app.ticker.add((ticker) => {
  //   elapsed += ticker.deltaTime;
  //   sprite.x = 100.0 + Math.cos(elapsed / 50.0) * 100.0;
  // })
})();
