
import Joi from 'joi';

export const registerSchema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
});

export const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
});

export const createTaskSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    status: Joi.string().valid('pending', 'in-progress', 'completed'),
    dueDate: Joi.date().required(),
});

export const updateTaskSchema = Joi.object({
    title: Joi.string(),
    description: Joi.string(),
    status: Joi.string().valid('pending', 'in-progress', 'completed'),
    dueDate: Joi.date(),
}).min(1);
