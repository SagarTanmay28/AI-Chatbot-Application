const mongoose = require('mongoose');

function connectDB() {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ai-chatbot-app';

    return mongoose.connect(mongoUri)
        .then(() => console.log('MongoDB connected'))
        .catch((err) => {
            console.error('MongoDB connection error:', err.message);
            throw err;
        });
}

module.exports = connectDB;