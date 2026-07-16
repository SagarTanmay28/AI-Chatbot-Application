const http = require('http');
const app = require('./src/app');
const connectDB = require('./src/db/db');
const setupSocketServer = require('./src/socket/socket.server');

const httpServer = http.createServer(app);
const PORT = process.env.PORT || 3000;

setupSocketServer(httpServer);

connectDB().catch(() => {
  console.warn('Continuing without a live MongoDB connection.');
});

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});