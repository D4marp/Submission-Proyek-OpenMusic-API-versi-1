# OpenMusic API V1

API untuk aplikasi pemutar musik OpenMusic versi 1.0.0 yang dibangun menggunakan Hapi.js framework dan PostgreSQL database.

## Fitur

- Pengelolaan Album (CRUD)
- Pengelolaan Song/Lagu (CRUD)
- Data validation menggunakan Joi
- Error handling yang proper
- Database PostgreSQL dengan migrations
- Query parameter untuk pencarian lagu
- Menampilkan daftar lagu dalam detail album

## Instalasi

1. Clone repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Setup environment variables di file `.env`:

   ```
   HOST=localhost
   PORT=5000
   PGUSER=postgres
   PGPASSWORD=password
   PGDATABASE=openmusic
   PGHOST=localhost
   PGPORT=5432
   ```

4. Buat database PostgreSQL dengan nama `openmusic`

5. Jalankan migrations:

   ```bash
   npm run migrate up
   ```

6. Jalankan aplikasi:
   ```bash
   npm start
   ```

## API Endpoints

### Albums

- `POST /albums` - Menambah album baru
- `GET /albums/{id}` - Mendapatkan detail album beserta lagu-lagunya
- `PUT /albums/{id}` - Mengubah data album
- `DELETE /albums/{id}` - Menghapus album

### Songs

- `POST /songs` - Menambah lagu baru
- `GET /songs` - Mendapatkan semua lagu (support query parameter ?title dan ?performer)
- `GET /songs/{id}` - Mendapatkan detail lagu
- `PUT /songs/{id}` - Mengubah data lagu
- `DELETE /songs/{id}` - Menghapus lagu

## Response Format

### Success Response

```json
{
  "status": "success",
  "data": {
    // data response
  }
}
```

### Fail Response (Client Error)

```json
{
  "status": "fail",
  "message": "error message"
}
```

### Error Response (Server Error)

```json
{
  "status": "error",
  "message": "error message"
}
```

## Data Validation

### Album Payload

- `name`: string, required
- `year`: number, required

### Song Payload

- `title`: string, required
- `year`: number, required
- `genre`: string, required
- `performer`: string, required
- `duration`: number, optional
- `albumId`: string, optional
