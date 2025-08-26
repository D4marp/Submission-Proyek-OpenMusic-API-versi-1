// Test script untuk memastikan semua modul dapat dimuat dengan benar
console.log("=== Testing OpenMusic API V1 Modules ===\n");

try {
  // Test loading exceptions
  console.log("✓ Loading exceptions...");
  const ClientError = require("./src/exceptions/ClientError");
  const InvariantError = require("./src/exceptions/InvariantError");
  const NotFoundError = require("./src/exceptions/NotFoundError");
  console.log("  ✓ ClientError loaded");
  console.log("  ✓ InvariantError loaded");
  console.log("  ✓ NotFoundError loaded");

  // Test loading validators
  console.log("\n✓ Loading validators...");
  const AlbumsValidator = require("./src/validator/albums");
  const SongsValidator = require("./src/validator/songs");
  console.log("  ✓ AlbumsValidator loaded");
  console.log("  ✓ SongsValidator loaded");

  // Test loading services (akan error tanpa database, tapi pastikan syntax OK)
  console.log("\n✓ Loading services...");
  const AlbumsService = require("./src/services/AlbumsService");
  const SongsService = require("./src/services/SongsService");
  console.log("  ✓ AlbumsService loaded");
  console.log("  ✓ SongsService loaded");

  // Test loading API modules
  console.log("\n✓ Loading API modules...");
  const albums = require("./src/api/albums");
  const songs = require("./src/api/songs");
  console.log("  ✓ Albums API loaded");
  console.log("  ✓ Songs API loaded");

  console.log("\n🎉 All modules loaded successfully!");
  console.log("\n📋 Next steps:");
  console.log("1. Setup PostgreSQL database");
  console.log("2. Configure .env file");
  console.log("3. Run migrations: npm run migrate:up");
  console.log("4. Start server: npm start");
} catch (error) {
  console.error("❌ Error loading modules:", error.message);
  console.error("\n🔧 Check your code for syntax errors.");
  process.exit(1);
}
