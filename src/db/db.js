'use strict';

const Database = require('better-sqlite3');
const path = require('path');
const { SCHEMA } = require('./schema');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '../../fts.db');

let _db;

function getDb() {
  if (!_db) {
    _db = new Database(DB_PATH);
    _db.pragma('journal_mode = WAL');
    _db.pragma('foreign_keys = ON');
    _db.exec(SCHEMA);
  }
  return _db;
}

module.exports = { getDb };
