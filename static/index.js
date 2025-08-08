import {Application, Assets, Sprite} from '/pixi.mjs';

(async () => {
  const app = new Application();
  await app.init({background: '#1099bb', resizeTo: window});
  app.canvas.style.position = 'absolute';
  document.body.appendChild(app.canvas);

  // await Assets.load('sample.png');
  // let sprite = Sprite.from('sample.png');
  const texture = await Assets.load('bunny.png');
  const bunny = new Sprite(texture);
  app.stage.addChild(bunny);
  bunny.anchor.set(0.5)
  bunny.x = app.screen.width / 2
  bunny.y = app.screen.height / 2

  app.ticker.add((time) => {
    bunny.rotation += 0.1 * time.deltaTime;
  });

  // let elapsed = 0.0
  // app.ticker.add((ticker) => {
  //   elapsed += ticker.deltaTime;
  //   sprite.x = 100.0 + Math.cos(elapsed / 50.0) * 100.0;
  // })
})();
