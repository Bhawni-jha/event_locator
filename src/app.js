const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const eventsRouter = require('./routes/events');

const app = express();

// Morgan logging: use 'dev' format in development, 'common' in production
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('common'));
}

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, message: 'Event Locator API' }));

app.use('/api/events', eventsRouter);

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

module.exports = app;
