const { Server } = require('socket.io');
const aiService = require('../services/ai.service');

function setupSocketServer(httpServer) {
    const io = new Server(httpServer, {});

    io.on('connection', (socket) => {
        console.log('A user connected');

        socket.on('ai-message', async (message) => {
            try {
                const result = await aiService.generateContent(message);
                socket.emit('ai-message-response', result);
            } catch (error) {
                console.error('Socket AI message failed:', error.message);
                socket.emit('ai-message-response', 'Sorry, I could not generate a response right now.');
            }
        });

        socket.on('disconnect', () => {
            console.log('A user disconnected');
        });
    });
}

module.exports = setupSocketServer;