require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const User = require('./models/User');
const app = express();

app.use(express.json({ limit: '100kb' }));
app.get('/', (req, res) => res.json({ message: 'Project Management API' }));
app.use('/api/users', require('./routes/api/userRoutes'));
app.use('/api', require('./routes/api/taskRoutes'));
app.use('/api/projects', require('./routes/api/projectRoutes'));

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Express 5 forwards rejected async route promises here automatically.
app.use((err, req, res, next) => {
  if (err.code === 11000) return res.status(409).json({ message: 'Email already registered' });
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid or missing field values' });
  }
  if (err.status === 400 || err.status === 413) {
    return res.status(err.status).json({ message: 'Invalid or oversized request body' });
  }
  console.error(err.name);
  res.status(500).json({ message: 'Internal server error' });
});

async function start() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32 ||
      process.env.JWT_SECRET === 'replace_with_a_random_secret') {
    throw new Error('Configure a strong JWT_SECRET');
  }
  await connectDB();
  await User.init(); // Ensure the unique email index exists.
  app.listen(process.env.PORT || 3000, () => console.log('API is running'));
}

start().catch(error => {
  console.error(error.message);
  process.exit(1);
});
