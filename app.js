const express = require('express');
const morgan = require('morgan');
const healthRoutes = require('./routes/health');

const app = express();

app.set('trust proxy', true);
app.use(express.json());
app.use(morgan('combined'));

app.use('/api/health', healthRoutes);

app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found' });
});

app.use((err, req, res, next) => {
  const statusCode = err.status || 500;
  const response = {
    message: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
  };
  if (process.env.NODE_ENV !== 'production') {
    response.stack = err.stack;
  }
  res.status(statusCode).json(response);
});

module.exports = app;
