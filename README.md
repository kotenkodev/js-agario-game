# Socket Agar.io Clone

A real-time multiplayer Agar.io-style game built with Node.js, Express, Socket.IO, and HTML5 Canvas.

## Features

- Real-time multiplayer updates over WebSockets
- Mouse-based movement
- Orb absorption and growth mechanics
- Player-vs-player absorption logic
- Live leaderboard updates
- Simple modal-based game start flow

## Tech Stack

- Node.js (CommonJS)
- Express
- Socket.IO
- Vanilla JavaScript
- HTML5 Canvas
- Bootstrap (UI)

## Project Structure

```text
.
|-- public/
|   |-- index.html
|   |-- styles.css
|   |-- ui.js
|   |-- canvas.js
|   |-- sockets.js
|   `-- images/
|-- server/
|   `-- main.js
|-- socket/
|   |-- main.js
|   |-- checkCollisions.js
|   `-- classes/
|       |-- Orb.js
|       |-- Player.js
|       |-- PlayerConfig.js
|       `-- PlayerData.js
|-- server.js
|-- index.js
`-- package.json
```

## How It Works

1. Client opens the app and enters a player name.
2. Client emits `init` to join the game room.
3. Server creates player state and returns:
   - orb list
   - player index used by the client camera
4. Client continuously emits `tock` (movement vectors).
5. Server updates player position, checks collisions, and broadcasts:
   - `tick` (all players)
   - `orbSwitch` (respawn consumed orb)
   - `playerAbsorbed` (player collision result)
   - `updateLeaderboard`
6. Client renders players and orbs on each animation frame.

## Socket Events

### Client -> Server

- `init`: initialize player and get initial game state
- `tock`: send movement vectors

### Server -> Client

- `tick`: array of players and positions
- `orbSwitch`: consumed orb index + replacement orb
- `playerAbsorbed`: absorption event payload
- `updateLeaderboard`: sorted/updated leaderboard data

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Run

```bash
npm start
```

Open your browser at:

```text
http://localhost:9000
```

## Available Scripts

- `npm start`: starts the server
- `npm test`: placeholder test script
- `npm run format`: format project files with Prettier

## Gameplay

- Move the mouse to control direction.
- Absorb orbs to gain score and size.
- Larger players can absorb smaller players.
- Leaderboard updates as players score points.

## Notes

- The server currently listens on port `9000`.
- Console startup message in `server.js` still says `3000`; this is only a log text mismatch and does not affect runtime.

## Future Improvements

- Add proper sorting modes for leaderboard buttons
- Add reconnect/respawn flow
- Add tests for collision and movement logic
- Improve world bounds and camera smoothing
- Persist player stats
