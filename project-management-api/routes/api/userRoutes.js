const router = require('express').Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../../models/User');

router.post('/register', async (req, res) => {
  const { username, email, password } = req.body || {};
  if ([username, email, password].some(value => typeof value !== 'string')) {
    return res.status(400).json({ message: 'Username, email and password are required' });
  }
  const user = await User.create({ username, email, password });
  res.status(201).json({ id: user.id, username: user.username, email: user.email });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string' || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ message: 'Valid email and password required' });
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET,
    { algorithm: 'HS256', expiresIn: '1h' });
  res.json({ token });
});

module.exports = router;
