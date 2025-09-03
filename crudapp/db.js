const path = require("path");
const sqlite3 = require("sqlite3").verbose();

// DB file will be created if it doesn't exist
const db = new sqlite3.Database(path.resolve(__dirname, "database.sqlite"));

// Always enable FK constraints (needed for ON DELETE CASCADE)
db.exec("PRAGMA foreign_keys = ON");

module.exports = db;