'use strict';

const { PORT, NODE_ENV, TURNSTILE_WORKER_URL, SITE_URL } = require('./config');
const express = require('express');
const fs = require('fs');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const apiRouter = require('./routes/api');

const app = express();

// Cache index.html at startup with SITE_URL injected for OG tags.
const indexHtml = fs.readFileSync(path.join(__dirname, '../public/index.html'), 'utf8')
  .replace(/\{\{SITE_URL\}\}/g, SITE_URL);

app.set('trust proxy', 1);

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", 'https://challenges.cloudflare.com'],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", 'data:'],
      connectSrc: ["'self'", TURNSTILE_WORKER_URL].filter(Boolean),
      frameSrc: ["'self'", 'https://challenges.cloudflare.com'],
      manifestSrc: ["'self'"],
      workerSrc: ["'self'"],
    },
  },
}));

app.use(morgan(NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json());

app.use('/api', apiRouter);

// Serve index.html for root before express.static so OG tags are injected.
app.get('/', (req, res) => res.type('html').send(indexHtml));

app.use(express.static(path.join(__dirname, '../public')));

app.get('*', (req, res) => res.type('html').send(indexHtml));

app.use((err, req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`FTS running on port ${PORT} [${NODE_ENV}]`);
});
