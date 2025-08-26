# Setup Database OpenMusic API

## Prasyarat

- PostgreSQL sudah terinstall dan berjalan
- Memiliki akses user PostgreSQL (default: postgres)

## Langkah Setup Database

### 1. Masuk ke PostgreSQL

```bash
psql -U postgres
```

### 2. Buat database openmusic

```sql
CREATE DATABASE openmusic;
```

### 3. Keluar dari psql dan masuk ke database openmusic

```bash
\q
psql -U postgres -d openmusic
```

### 4. Jalankan script SQL untuk membuat tabel

```sql
-- Membuat tabel albums
CREATE TABLE albums (
    id VARCHAR(50) PRIMARY KEY,
    name TEXT NOT NULL,
    year INTEGER NOT NULL
);

-- Membuat tabel songs
CREATE TABLE songs (
    id VARCHAR(50) PRIMARY KEY,
    title TEXT NOT NULL,
    year INTEGER NOT NULL,
    genre TEXT NOT NULL,
    performer TEXT NOT NULL,
    duration INTEGER,
    album_id VARCHAR(50),
    FOREIGN KEY (album_id) REFERENCES albums(id) ON DELETE CASCADE
);
```

### 5. Konfigurasi Environment Variables

Sesuaikan file `.env` dengan konfigurasi database Anda:

```
HOST=localhost
PORT=5000
PGUSER=postgres
PGPASSWORD=your_password
PGDATABASE=openmusic
PGHOST=localhost
PGPORT=5432
```

### 6. Test Database Connection

Jalankan aplikasi:

```bash
npm start
```

## Alternatif: Menggunakan Migrations

Jika PostgreSQL sudah berjalan, Anda bisa menggunakan migrations:

```bash
npm run migrate:up
```

Untuk rollback migrations:

```bash
npm run migrate:down
```

## Testing Data

Setelah database setup, Anda bisa menambahkan data test:

### Tambah Album

```bash
curl -X POST http://localhost:5000/albums \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Viva la Vida",
    "year": 2008
  }'
```

### Tambah Song

```bash
curl -X POST http://localhost:5000/songs \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Life in Technicolor",
    "year": 2008,
    "genre": "Indie",
    "performer": "Coldplay",
    "duration": 120,
    "albumId": "album-Mk8AnmCp210PwT6B"
  }'
```

## Troubleshooting

1. **Error koneksi database**: Pastikan PostgreSQL berjalan dan kredensial di .env benar
2. **Port sudah digunakan**: Ubah PORT di .env ke port lain (misal 3000)
3. **Permission denied**: Pastikan user PostgreSQL memiliki privilege yang cukup
