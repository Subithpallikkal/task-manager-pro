
import type { Request, Response, NextFunction } from 'express';
import * as userService from '../services/userService.js';
import AppError from '../utils/AppError.js';

export const register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await userService.registerUser(req.body);
        res.status(201).json(result);
    } catch (error: any) {
        next(error);
    }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await userService.loginUser(req.body);
        res.status(200).json(result);
    } catch (error: any) {
        next(error);
    }
};
