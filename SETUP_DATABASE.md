# Setup Database untuk OpenMusic API V1

## Prerequisites

1. PostgreSQL harus sudah terinstall
2. Database dengan nama `openmusic` harus sudah dibuat

## Setup dengan Laragon (Windows)

### 1. Install PostgreSQL di Laragon

1. Buka Laragon
2. Klik Menu -> PostgreSQL -> Download & Install
3. Restart Laragon services

### 2. Buat Database

```sql
-- Buka pgAdmin atau psql terminal
CREATE DATABASE openmusic;
```

### 3. Konfigurasi Environment

Buat file `.env` di root project:

```env
# Database
PGUSER=postgres
PGHOST=localhost
PGPASSWORD=your_password
PGDATABASE=openmusic
PGPORT=5432

# Server
HOST=localhost
PORT=5000
```

### 4. Jalankan Migrasi

```bash
npm run migrate:up
```

## Setup Manual (Jika PostgreSQL sudah ada)

### 1. Buat Database dan Tabel Manual

Jalankan script SQL berikut:

```sql
-- Buat database
CREATE DATABASE openmusic;

-- Gunakan database
\c openmusic;

-- Buat tabel albums
CREATE TABLE albums (
    id VARCHAR(50) PRIMARY KEY,
    name TEXT NOT NULL,
    year INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Buat tabel songs
CREATE TABLE songs (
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
```

## Testing Koneksi Database

Jalankan perintah berikut untuk test koneksi:

```bash
npm run test:db
```

## Jalankan Server

```bash
npm start
```

Server akan berjalan di http://localhost:5000

## Testing API

Import Postman collection yang tersedia:

- File: `OpenMusic API V1 Test/Open Music API V1 Test.postman_collection.json`
- Environment: `OpenMusic API V1 Test/OpenMusic API Test.postman_environment.json`
