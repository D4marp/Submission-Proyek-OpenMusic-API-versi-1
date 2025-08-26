-- Membuat database (jalankan sebagai superuser)
-- CREATE DATABASE openmusic;

-- Menggunakan database openmusic
-- \c openmusic;

-- Membuat tabel albums
CREATE TABLE IF NOT EXISTS albums (
    id VARCHAR(50) PRIMARY KEY,
    name TEXT NOT NULL,
    year INTEGER NOT NULL
);

-- Membuat tabel songs
CREATE TABLE IF NOT EXISTS songs (
    id VARCHAR(50) PRIMARY KEY,
    title TEXT NOT NULL,
    year INTEGER NOT NULL,
    genre TEXT NOT NULL,
    performer TEXT NOT NULL,
    duration INTEGER,
    album_id VARCHAR(50),
    FOREIGN KEY (album_id) REFERENCES albums(id) ON DELETE CASCADE
);

-- Membuat tabel untuk tracking migrations (opsional, untuk kompatibilitas dengan node-pg-migrate)
CREATE TABLE IF NOT EXISTS pgmigrations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    run_on TIMESTAMP NOT NULL DEFAULT NOW()
);
