/* eslint-disable */
process.env.JWT_SECRET = 'test_secret';
process.env.ALLOWED_ORIGIN = 'http://localhost:3000';

const request = require('supertest');
const app = require('../src/app');

describe('Auth flow', () => {
  it('POST /auth/login should return a token', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ username: 'testuser', password: 'secret' });
    expect(res.status).toBe(200);
    expect(typeof res.body.token).toBe('string');
  });

  it('GET /auth/verify should validate token and return user info', async () => {
    const login = await request(app)
      .post('/auth/login')
      .send({ username: 'testuser', password: 'secret' });
    const token = login.body.token;

    const verify = await request(app)
      .get('/auth/verify')
      .set('Authorization', `Bearer ${token}`);

    expect(verify.status).toBe(200);
    expect(verify.body).toHaveProperty('user');
    expect(verify.body.user.username).toBe('testuser');
  });
});


