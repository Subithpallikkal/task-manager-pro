



import type { Response, NextFunction } from 'express';
import * as taskService from '../services/taskService.js';
import type { AuthenticatedRequest } from '../types/express.js';
import AppError from '../utils/AppError.js';

export const createTask = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        const userId = req.user as string;
        const task = await taskService.createTask(req.body, userId);
        res.status(201).json(task);
    } catch (error: any) {
        next(error);
    }
};

export const getTasks = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        const userId = req.user as string;
        const result = await taskService.getTasks(userId, req.query);
        res.status(200).json(result);
    } catch (error: any) {
        next(error);
    }
};

export const getTask = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        const userId = req.user as string;
        const taskId = req.params.id as string;
        const task = await taskService.getTaskById(taskId, userId);
        res.status(200).json(task);
    } catch (error: any) {
        next(error);
    }
};

export const updateTask = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        const userId = req.user as string;
        const taskId = req.params.id as string;
        const task = await taskService.updateTask(taskId, userId, req.body);
        res.status(200).json(task);
    } catch (error: any) {
        next(error);
    }
};

export const deleteTask = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        const userId = req.user as string;
        const taskId = req.params.id as string;
        const task = await taskService.deleteTask(taskId, userId);
        res.status(200).json({ message: 'Task deleted' });
    } catch (error: any) {
        next(error);
    }
};
