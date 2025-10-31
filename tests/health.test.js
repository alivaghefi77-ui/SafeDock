/* eslint-disable */
process.env.JWT_SECRET = 'test_secret';
process.env.ALLOWED_ORIGIN = 'http://localhost:3000';

const request = require('supertest');
const app = require('../src/app');

describe('GET /health', () => {
  it('should return ok status and structure', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(typeof res.body.uptime).toBe('number');
    expect(typeof res.body.timestamp).toBe('string');
  });
});


