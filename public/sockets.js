const socket = io.connect('http://localhost:9000');

const init = async () => {
  const initData = await socket.emitWithAck('init', {
    playerName: player.name,
  });
  setInterval(async () => {
    socket.emit('tock', {
      xVector: player.xVector ? player.xVector : 0.1,
      yVector: player.yVector ? player.yVector : 0.1,
    });
  }, 33);
  orbs = initData.orbs;
  player.indexInPlayers = initData.indexInPlayers;
  draw();
};

socket.on('tick', (playersArray) => {
  players = playersArray;
  const currentPlayer = players[player.indexInPlayers];
  if (currentPlayer && currentPlayer.playerData) {
    player.locX = currentPlayer.playerData.locX;
    player.locY = currentPlayer.playerData.locY;
  }
});

socket.on('orbSwitch', (orbData) => {
  orbs.splice(orbData.capturedOrbI, 1, orbData.newOrb);
});

socket.on('playerAbsorbed', (absorbData) => {
  console.log('Player who absorbed', absorbData.absorber);
  console.log('Player was absorbed another player', absorbData.absorbedBy);
});

socket.on('updateLeaderboard', (leaderboardArray) => {
  document.querySelector('.leader-board').innerHTML = '';
  leaderboardArray.forEach((p) => {
    document.querySelector('.leader-board').innerHTML +=
      `<li class="leaderboard-player">${p.name} - ${p.score}</li>`;
  });
});
