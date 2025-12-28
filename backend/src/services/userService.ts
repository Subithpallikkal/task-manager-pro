
import User, { type IUser } from '../models/User.js';
import jwt from 'jsonwebtoken';
import AppError from '../utils/AppError.js';

export const registerUser = async (userData: Partial<IUser>): Promise<{ token: string }> => {
    const { name, email, password } = userData;
    if (!name || !email || !password) {
        throw new AppError('Please provide name, email, and password', 400);
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new AppError('User already exists', 400);
    }

    const user = new User({ name, email, password });
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { expiresIn: '1d' });

    return { token };
};

export const loginUser = async (credentials: Partial<IUser>): Promise<{ token: string }> => {
    const { email, password } = credentials;
    if (!email || !password) {
        throw new AppError('Please provide email and password', 400);
    }

    const user = await User.findOne({ email });
    if (!user || !user.password) {
        throw new AppError('Invalid credentials', 401);
    }

    const isMatch = await user.isPasswordMatch(password);
    if (!isMatch) {
        throw new AppError('Invalid credentials', 401);
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { expiresIn: '1d' });

    return { token };
};
