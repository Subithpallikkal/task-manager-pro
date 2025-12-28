
import type { Request, Response, NextFunction } from 'express';
import type { Schema } from 'joi';
import AppError from '../utils/AppError.js';

export const validate = (schema: Schema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const { error } = schema.validate(req.body);
        if (error) {
            const errorMessage = (error.details && error.details.length > 0 && error.details[0] && error.details[0].message) ? error.details[0].message : 'Validation error';
            return next(new AppError(errorMessage, 400));
        }
        next();
    };
};
