
const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

const app = require('../src/app');

// Test 1: Root endpoint
test('GET / should return welcome message', async () => {
    const response = await request(app).get('/');

    assert.equal(response.status, 200);
    assert.equal(
        response.body.message,
        'Welcome to our DevSecOps API'
    );
});

// Test 2: Health endpoint
test('GET /health should return healthy status', async () => {
    const response = await request(app).get('/health');

    assert.equal(response.status, 200);
    assert.equal(response.body.status, 'healthy');
});

// Test 3: Tasks endpoint
test('GET /api/tasks should return three tasks', async () => {
    const response = await request(app).get('/api/tasks');

    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
    assert.equal(response.body.totalTasks, 3);
    assert.equal(response.body.data.length, 3);
});
// Test 4: Express should not expose framework information
test('API should not expose X-Powered-By header', async () => {
    const response = await request(app).get('/');

    assert.equal(response.headers['x-powered-by'], undefined);
});