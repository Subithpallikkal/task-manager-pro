
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../index.js';
import User from '../models/User.js';

let token: string;
let userId: string;
let taskId: string;

beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI!);
});

afterAll(async () => {
    await mongoose.disconnect();
});

describe('API Tests', () => {
    let token: string;
    let userId: string;
    let taskId: string;

    describe('Auth Routes', () => {
        it('should register a new user and set the token', async () => {
            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    name: 'Test User',
                    email: 'test@example.com',
                    password: 'password123',
                });
            expect(res.statusCode).toEqual(201);
            expect(res.body).toHaveProperty('token');
            token = res.body.token;
        });
    });

    describe('Task Routes', () => {
        beforeAll(async () => {
            const userResponse = await User.findOne({ email: 'test@example.com' });
            userId = userResponse?._id.toString() || '';
        });


        it('should create a new task', async () => {
            const res = await request(app)
                .post('/api/tasks')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    title: 'Test Task',
                    description: 'This is a test task',
                    dueDate: new Date(),
                });
            expect(res.statusCode).toEqual(201);
            expect(res.body).toHaveProperty('title', 'Test Task');
            taskId = res.body._id;
        });

        it('should get all tasks', async () => {
            const res = await request(app)
                .get('/api/tasks')
                .set('Authorization', `Bearer ${token}`);
            expect(res.statusCode).toEqual(200);
            expect(res.body).toHaveProperty('tasks');
            expect(res.body.tasks.length).toBe(1);
        });

        it('should get a task by id', async () => {
            const res = await request(app)
                .get(`/api/tasks/${taskId}`)
                .set('Authorization', `Bearer ${token}`);
            expect(res.statusCode).toEqual(200);
            expect(res.body).toHaveProperty('_id', taskId);
        });

        it('should update a task', async () => {
            const res = await request(app)
                .put(`/api/tasks/${taskId}`)
                .set('Authorization', `Bearer ${token}`)
                .send({
                    title: 'Updated Test Task',
                });
            expect(res.statusCode).toEqual(200);
            expect(res.body).toHaveProperty('title', 'Updated Test Task');
        });

        it('should delete a task', async () => {
            const res = await request(app)
                .delete(`/api/tasks/${taskId}`)
                .set('Authorization', `Bearer ${token}`);
            expect(res.statusCode).toEqual(200);
            expect(res.body).toHaveProperty('message', 'Task deleted');
        });
    });
});
