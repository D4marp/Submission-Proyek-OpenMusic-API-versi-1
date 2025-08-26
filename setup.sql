-- OpenMusic API V1 Database Setup
-- Jalankan script ini di PostgreSQL untuk membuat database dan tabel

-- Buat database (jalankan sebagai superuser)
-- CREATE DATABASE openmusic;

-- Gunakan database openmusic
-- \c openmusic;

-- Buat tabel albums
CREATE TABLE IF NOT EXISTS albums (
    id VARCHAR(50) PRIMARY KEY,
    name TEXT NOT NULL,
    year INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Buat tabel songs
CREATE TABLE IF NOT EXISTS songs (
    id VARCHAR(50) PRIMARY KEY,
    title TEXT NOT NULL,
    year INTEGER NOT NULL,
    performer TEXT NOT NULL,
    genre TEXT NOT NULL,
    duration INTEGER,
    album_id VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (album_id) REFERENCES albums(id) ON DELETE CASCADE
);

-- Insert sample data untuk testing (opsional)
INSERT INTO albums (id, name, year) VALUES 
('album-1', 'Sample Album', 2023),
('album-2', 'Another Album', 2024)
ON CONFLICT (id) DO NOTHING;

INSERT INTO songs (id, title, year, performer, genre, duration, album_id) VALUES
('song-1', 'Sample Song 1', 2023, 'Sample Artist', 'Pop', 180, 'album-1'),
('song-2', 'Sample Song 2', 2023, 'Sample Artist', 'Rock', 240, 'album-1'),
('song-3', 'Independent Song', 2024, 'Another Artist', 'Jazz', 200, NULL)
ON CONFLICT (id) DO NOTHING;
