const io = require('../server').io;
const app = require('../server').app;

io.on('connection', (socket) => {
  console.log('New client connected');
});
