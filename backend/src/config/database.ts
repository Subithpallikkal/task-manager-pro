import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';

const connectDB = async () => {
    if (process.env.NODE_ENV === 'test') {
        return Promise.resolve();
    }
    try {
        await mongoose.connect(process.env.MONGO_URI!, {});
        console.log('MongoDB connected');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1);
    }
};

export default connectDB;
