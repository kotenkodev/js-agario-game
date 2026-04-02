const io = require('../server').io;
const app = require('../server').app;

const Orb = require('./classes/Orb');
const Player = require('./classes/Player');
const PlayerData = require('./classes/PlayerData');
const PlayerConfig = require('./classes/PlayerConfig');

const orbs = [];
const settings = {
  defaultNumberOfOrbs: 500,
  defaultSpeed: 6,
  defaultSize: 6,
  defaultZoom: 1.5,
  wordlWidth: 500,
  worldHeight: 500,
  defaultGenericOrbSize: 5,
};

function initGame() {
  for (let i = 0; i < settings.defaultNumberOfOrbs; i++) {
    orbs.push(new Orb(settings));
  }
}

io.on('connection', (socket) => {
  const playerConfig = new PlayerConfig(settings);
  const playerData = new PlayerData('Player', settings);
  const player = new Player(socket.id, playerConfig, playerData);

  socket.emit('init', { orbs, player });
});

initGame();
