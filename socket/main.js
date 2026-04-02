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
  worldWidth: 500,
  worldHeight: 500,
  defaultGenericOrbSize: 5,
};

const players = [];

function initGame() {
  for (let i = 0; i < settings.defaultNumberOfOrbs; i++) {
    orbs.push(new Orb(settings));
  }
}

io.on('connection', (socket) => {
  socket.on('init', (playerObj, callback) => {
    if (players.length === 0) {
      setInterval(() => {
        io.to('game').emit('tick', players);
      }, 33);
    }

    socket.join('game');

    const playerConfig = new PlayerConfig(settings);
    const playerData = new PlayerData(playerObj.playerName, settings);
    const player = new Player(socket.id, playerConfig, playerData);
    players.push(player);

    callback(orbs);
  });
});

initGame();
