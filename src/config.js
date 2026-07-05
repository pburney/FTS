'use strict';

require('dotenv').config();

module.exports = {
  PORT: parseInt(process.env.PORT || '3000', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',
  DB_PATH: process.env.DB_PATH || null,
  TURNSTILE_WORKER_URL: process.env.TURNSTILE_WORKER_URL || null,
  SITE_URL: process.env.SITE_URL || 'http://localhost:3000',
};
