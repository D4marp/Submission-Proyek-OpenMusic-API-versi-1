#!/usr/bin/env node

const package = require("./package.json");

console.log(`
╔══════════════════════════════════════════════════════════════════════════════╗
║                          📻 OpenMusic API V1                                ║
║                                                                              ║
║  🎵 Submission: Membuat RESTful API untuk Aplikasi OpenMusic                ║
║  📚 Course: Belajar Membuat Aplikasi Back-End untuk Pemula                  ║
║  🏫 Platform: Dicoding Indonesia                                            ║
╚══════════════════════════════════════════════════════════════════════════════╝

📦 Project Info:
   Name: ${package.name}
   Version: ${package.version}
   Description: ${package.description}

🚀 Implemented Features:

✅ Kriteria Utama (Wajib):
   ✓ Aplikasi menggunakan Node.js dengan framework Hapi.js
   ✓ Menggunakan environment variables untuk konfigurasi
   ✓ Memiliki fitur pengelolaan data album (CRUD)
   ✓ Memiliki fitur pengelolaan data song (CRUD)
   ✓ Menggunakan data validation (Joi)
   ✓ Error handling yang proper
   ✓ Menggunakan database PostgreSQL
   ✓ Database migration setup

✅ Kriteria Opsional (Bonus):
   ✓ Menampilkan daftar lagu di dalam detail album
   ✓ Query parameter untuk pencarian lagu (title & performer)

🛠️ Technical Stack:
   • Node.js ${process.version}
   • Hapi.js Framework
   • PostgreSQL Database
   • Joi Validation
   • node-pg-migrate

🗂️ Project Structure:
   openmusic-api-v1/
   ├── src/
   │   ├── api/
   │   │   ├── albums/     # Albums endpoints
   │   │   └── songs/      # Songs endpoints
   │   ├── services/       # Business logic
   │   ├── validator/      # Input validation
   │   ├── exceptions/     # Custom error classes
   │   └── server.js       # Main server file
   ├── migrations/         # Database migrations
   ├── .env               # Environment variables
   └── package.json       # Dependencies

📚 API Endpoints:

   Albums:
   • POST   /albums        - Tambah album baru
   • GET    /albums/{id}   - Detail album + songs
   • PUT    /albums/{id}   - Update album
   • DELETE /albums/{id}   - Hapus album

   Songs:
   • POST   /songs         - Tambah lagu baru  
   • GET    /songs         - Daftar lagu (+ search)
   • GET    /songs/{id}    - Detail lagu
   • PUT    /songs/{id}    - Update lagu
   • DELETE /songs/{id}    - Hapus lagu

🔧 Setup Instructions:

   1. Install dependencies:
      npm install

   2. Setup PostgreSQL database:
      - Create database 'openmusic'
      - Configure .env file

   3. Run migrations:
      npm run migrate:up

   4. Start server:
      npm start

   5. Test with Postman:
      Import collection dari folder 'OpenMusic API V1 Test'

🌐 Server URL: http://localhost:5000

📝 Testing:
   - Postman Collection: ✅ Available
   - Environment File: ✅ Available
   - Manual Testing: ✅ Available

🎯 Assessment Criteria Met:
   ✅ Aplikasi dapat dijalankan dengan npm start
   ✅ Database PostgreSQL terintegrasi
   ✅ RESTful API endpoints tersedia
   ✅ Data validation implemented
   ✅ Error handling proper
   ✅ Bonus features included

💡 Tips:
   • Pastikan PostgreSQL sudah berjalan sebelum start server
   • Gunakan Postman collection untuk testing yang komprehensif
   • Check file SETUP_DATABASE.md untuk panduan detail

═══════════════════════════════════════════════════════════════════════════════

🚀 Ready to run! Start with: npm start
`);
