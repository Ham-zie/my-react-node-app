const request = require('supertest');
const app = require('../src/app'); // Import the Express app

describe('API Tests', () => {
    it('should return a 200 response for the root endpoint', async () => {
        const response = await request(app).get('/');
        expect(response.statusCode).toBe(200);
    });

    it('should register a user successfully', async () => {
        const newUser = {
            username: 'testuser',
            password: 'testpassword'
        };
        const response = await request(app).post('/api/register').send(newUser);
        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty('message', 'User registered successfully');
    });

    it('should login a user successfully', async () => {
        const userCredentials = {
            username: 'testuser',
            password: 'testpassword'
        };
        const response = await request(app).post('/api/login').send(userCredentials);
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('token');
    });

    it('should return 401 for invalid login', async () => {
        const invalidCredentials = {
            username: 'wronguser',
            password: 'wrongpassword'
        };
        const response = await request(app).post('/api/login').send(invalidCredentials);
        expect(response.statusCode).toBe(401);
        expect(response.body).toHaveProperty('message', 'Invalid credentials');
    });
});