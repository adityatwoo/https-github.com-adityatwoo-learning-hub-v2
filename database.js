
const Database = require("better-sqlite3");

// Membuat database baru
const db = new Database("learning-v2.db");

// Membuat tabel aktivitas
db.exec(`
  CREATE TABLE IF NOT EXISTS aktivitas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL,
    kegiatan TEXT NOT NULL,
    waktu DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

console.log("Database berhasil dibuat!");

module.exports = db;
