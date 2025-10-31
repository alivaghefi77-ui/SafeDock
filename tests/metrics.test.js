/* eslint-disable */
process.env.JWT_SECRET = 'test_secret';
process.env.ALLOWED_ORIGIN = 'http://localhost:3000';

const request = require('supertest');
const app = require('../src/app');

describe('GET /metrics', () => {
  it('should return metrics with memory, cpu and requestCount', async () => {
    const res = await request(app).get('/metrics');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('memory');
    expect(res.body.memory).toHaveProperty('heapUsed');
    expect(res.body).toHaveProperty('cpu');
    expect(Array.isArray(res.body.cpu.loadAverage)).toBe(true);
    expect(res.body).toHaveProperty('requestCount');
  });
});


