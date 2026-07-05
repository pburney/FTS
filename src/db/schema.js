'use strict';

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS participants (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    device_id  TEXT    UNIQUE NOT NULL,
    joined_at  TEXT    NOT NULL DEFAULT (datetime('now')),
    state      TEXT
  );
`;

module.exports = { SCHEMA };
