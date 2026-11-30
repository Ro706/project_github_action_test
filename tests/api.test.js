
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';

import app from '../index.js';

describe('Express API Testing', () => {

    // Test 1: Home API
    it('GET / should return success and welcome message', async () => {
        const response = await request(app).get('/');

        assert.equal(response.status, 200);

        assert.deepEqual(response.body, {
            success: true,
            msg: 'Hello from the server'
        });
    });

    // Test 2: Health API
    it('GET /health should return server status', async () => {
        const response = await request(app).get('/health');

        assert.equal(response.status, 200);

        assert.deepEqual(response.body, {
            success: true,
            status: 'Server is running'
        });
    });

    // Test 3: Invalid API route
    it('GET /invalid should return 404', async () => {
        const response = await request(app).get('/invalid');

        assert.equal(response.status, 404);
    });

});
