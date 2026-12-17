const game = require("./src/game");

const loop = (world) => {
  while (game.running()) {
    game.update(world);
    game.draw(world);
  }
};

const main = () => {
  const world = game.setup();
  loop(world);
  game.teardown();
};

main();
