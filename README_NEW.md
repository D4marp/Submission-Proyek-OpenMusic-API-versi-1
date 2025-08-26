# OpenMusic API V1

API Backend untuk aplikasi OpenMusic yang menyediakan layanan manajemen album dan lagu.

## 🚀 Fitur

- ✅ **CRUD Albums**: Tambah, lihat, edit, dan hapus album
- ✅ **CRUD Songs**: Tambah, lihat, edit, dan hapus lagu
- ✅ **Relasi Album-Songs**: Lagu dapat dikaitkan dengan album
- ✅ **Search Songs**: Pencarian lagu berdasarkan title dan performer
- ✅ **Validation**: Validasi input menggunakan Joi
- ✅ **Error Handling**: Penanganan error yang proper
- ✅ **Database Migration**: Setup database otomatis

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Hapi.js
- **Database**: PostgreSQL
- **Validation**: Joi
- **Migration**: node-pg-migrate

## 📋 Prerequisites

1. **Node.js** (v14 atau lebih tinggi)
2. **PostgreSQL** (v12 atau lebih tinggi)
3. **npm** (biasanya sudah terinstall dengan Node.js)

## 🔧 Setup & Installation

### 1. Clone atau Extract Project

```bash
cd "d:\laragon\www\Project\Dicoding\backend mahir\openmusic-api-v1"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Database

#### Opsi A: Setup dengan PostgreSQL di Laragon

1. Install PostgreSQL di Laragon:

   - Buka Laragon
   - Menu -> PostgreSQL -> Download & Install
   - Start PostgreSQL service

2. Buat database:
   ```sql
   -- Buka pgAdmin atau psql
   CREATE DATABASE openmusic;
   ```

#### Opsi B: Setup Manual dengan SQL

1. Buat database `openmusic`
2. Jalankan script `setup.sql`:
   ```bash
   psql -U postgres -d openmusic -f setup.sql
   ```

### 4. Konfigurasi Environment

1. Salin file environment:

   ```bash
   cp .env.example .env
   ```

2. Edit file `.env` dengan konfigurasi database Anda:

   ```env
   # Database Configuration
   PGUSER=postgres
   PGHOST=localhost
   PGPASSWORD=your_password_here
   PGDATABASE=openmusic
   PGPORT=5432

   # Server Configuration
   HOST=localhost
   PORT=5000
   ```

### 5. Jalankan Migration (Opsional)

Jika menggunakan migration tools:

```bash
npm run migrate:up
```

### 6. Start Server

```bash
npm start
```

Server akan berjalan di: **http://localhost:5000**

## 📚 API Documentation

### Albums Endpoints

| Method | Endpoint       | Description           |
| ------ | -------------- | --------------------- |
| POST   | `/albums`      | Tambah album baru     |
| GET    | `/albums/{id}` | Dapatkan detail album |
| PUT    | `/albums/{id}` | Update album          |
| DELETE | `/albums/{id}` | Hapus album           |

### Songs Endpoints

| Method | Endpoint      | Description          |
| ------ | ------------- | -------------------- |
| POST   | `/songs`      | Tambah lagu baru     |
| GET    | `/songs`      | Dapatkan daftar lagu |
| GET    | `/songs/{id}` | Dapatkan detail lagu |
| PUT    | `/songs/{id}` | Update lagu          |
| DELETE | `/songs/{id}` | Hapus lagu           |

### Request/Response Examples

#### POST /albums

```json
// Request
{
  "name": "Viva La Vida",
  "year": 2008
}

// Response
{
  "status": "success",
  "message": "Album berhasil ditambahkan",
  "data": {
    "albumId": "album-Qbax5Oy7L8WKf74l"
  }
}
```

#### POST /songs

```json
// Request
{
  "title": "Life in Technicolor",
  "year": 2008,
  "performer": "Coldplay",
  "genre": "Pop",
  "duration": 120,
  "albumId": "album-Qbax5Oy7L8WKf74l" // opsional
}

// Response
{
  "status": "success",
  "message": "Lagu berhasil ditambahkan",
  "data": {
    "songId": "song-Qbax5Oy7L8WKf74l"
  }
}
```

#### GET /songs?title=Life&performer=Coldplay

```json
// Response
{
  "status": "success",
  "data": {
    "songs": [
      {
        "id": "song-Qbax5Oy7L8WKf74l",
        "title": "Life in Technicolor",
        "performer": "Coldplay"
      }
    ]
  }
}
```

## 🧪 Testing

### Manual Testing dengan Postman

1. Import collection: `OpenMusic API V1 Test/Open Music API V1 Test.postman_collection.json`
2. Import environment: `OpenMusic API V1 Test/OpenMusic API Test.postman_environment.json`
3. Jalankan collection tests

### Test Server (tanpa database)

```bash
node src/test-api.js
```

## 🗃️ Database Schema

### Albums Table

```sql
CREATE TABLE albums (
    id VARCHAR(50) PRIMARY KEY,
    name TEXT NOT NULL,
    year INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Songs Table

```sql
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

## 📝 Scripts

- `npm start` - Jalankan server production
- `npm run start:dev` - Jalankan server development dengan nodemon
- `npm run migrate:up` - Jalankan migration up
- `npm run migrate:down` - Rollback migration

## 🐛 Troubleshooting

### Database Connection Error

- Pastikan PostgreSQL sudah berjalan
- Periksa konfigurasi di file `.env`
- Pastikan database `openmusic` sudah dibuat

### Port Already in Use

- Ganti port di `.env` atau hentikan proses yang menggunakan port 5000

### Migration Error

- Jalankan setup manual dengan `setup.sql`
- Periksa koneksi database

## 📄 License

MIT License - Copyright (c) 2024

## 🤝 Contributing

1. Fork repository
2. Buat feature branch
3. Commit perubahan
4. Push ke branch
5. Buat Pull Request
