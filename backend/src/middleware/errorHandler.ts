
import type { Request, Response, NextFunction } from 'express';
import AppError from '../utils/AppError.js';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';

    if (err instanceof AppError) {
        statusCode = err.statusCode;
        message = err.message;
    } else {
        // Log programming errors for debugging in non-production environments
        if (process.env.NODE_ENV !== 'production') {
            console.error('ERROR 💥', err);
        }
    }

    res.status(statusCode).json({
        success: false,
        message: message,
        stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
    });
};
