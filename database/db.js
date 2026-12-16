const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

// Sciezka do pliku bazy SQLite (domyslnie lokalna, w Dockerze przez zmienna DB_PATH)
const dbPath = process.env.DB_PATH || path.join(__dirname, 'restaurant.sqlite');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

// Polaczenie z baza
const db = new Database(dbPath, {
    // verbose: console.log // odkomentuj, jesli chcesz widziec kazde zapytanie SQL w konsoli
});

// Wlaczenie obslugi kluczy obcych (foreign keys) w SQLite
db.pragma('foreign_keys = ON');

module.exports = db;
