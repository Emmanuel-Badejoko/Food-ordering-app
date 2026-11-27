const mongoose = require('mongoose');

const connectDB = async () => {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
        console.warn('MongoDB URI is not configured. Starting app without database connection.');
        return false;
    }

    try {
        await mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 5000,
        });

        console.log('MongoDB connected successfully');
        return true;
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);

        if (process.env.NODE_ENV === 'production') {
            process.exit(1);
        }

        console.warn('Continuing without MongoDB connection for local development.');
        return false;
    }
};

module.exports = connectDB;