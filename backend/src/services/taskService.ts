
import Task, { type ITask } from '../models/Task.js';
import AppError from '../utils/AppError.js';

export const createTask = async (taskData: Partial<ITask>, userId: string): Promise<ITask> => {
    const { title, description, status, dueDate } = taskData;
    if (!title || !description || !dueDate) {
        throw new AppError('Please provide title, description, and due date', 400);
    }

    const task = new Task({
        title,
        description,
        status,
        dueDate,
        user: userId,
    });

    await task.save();
    return task;
};

export const getTasks = async (userId: string, query: any): Promise<{ tasks: ITask[], total: number, page: number, pages: number }> => {
    const { status, search, sortBy, page = 1, limit = 10 } = query;
    const filter: any = { user: userId };

    if (status) {
        filter.status = status;
    }

    if (search) {
        filter.title = { $regex: search, $options: 'i' };
    }

    const sortOptions: any = {};
    if (sortBy && typeof sortBy === 'string') {
        const parts = sortBy.split(':').filter(Boolean) as string[];
        if (parts.length >= 2) {
            const sortField: string = parts[0]!;
            const sortOrder: string = parts[1]!;
            sortOptions[sortField] = sortOrder === 'desc' ? -1 : 1;
        }
    }

    const tasks = await Task.find(filter)
        .sort(sortOptions)
        .skip((Number(page) - 1) * Number(limit))
        .limit(Number(limit));

    const total = await Task.countDocuments(filter);

    return {
        tasks,
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
    };
};

export const getTaskById = async (taskId: string, userId: string): Promise<ITask | null> => {
    const task = await Task.findOne({ _id: taskId, user: userId });
    if (!task) {
        throw new AppError('Task not found', 404);
    }
    return task;
};

export const updateTask = async (taskId: string, userId: string, taskData: Partial<ITask>): Promise<ITask | null> => {
    const task = await Task.findOneAndUpdate(
        { _id: taskId, user: userId },
        taskData,
        { new: true, runValidators: true }
    );
    if (!task) {
        throw new AppError('Task not found', 404);
    }
    return task;
};

export const deleteTask = async (taskId: string, userId: string): Promise<ITask | null> => {
    const task = await Task.findOneAndDelete({ _id: taskId, user: userId });
    if (!task) {
        throw new AppError('Task not found', 404);
    }
    return task;
};
