const express = require('express');
const jwt = require('jsonwebtoken');
const { config } = require('../config/env');

const router = express.Router();

// Mock user for demo
const mockUser = { username: 'testuser' };

router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: true, message: 'username and password are required' });
  }
  const payload = { sub: username };
  const token = jwt.sign(payload, config.jwtSecret, { expiresIn: '1h' });
  return res.json({ token });
});

router.get('/verify', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) {
    return res.status(401).json({ error: true, message: 'Missing token' });
  }
  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    const username = decoded.sub || mockUser.username;
    return res.json({ user: { username } });
  } catch (err) {
    return res.status(401).json({ error: true, message: 'Invalid token' });
  }
});

module.exports = router;

