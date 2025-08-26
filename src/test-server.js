require("dotenv").config();

const Hapi = require("@hapi/hapi");

const init = async () => {
  const server = Hapi.server({
    port: process.env.PORT || 5000,
    host: process.env.HOST || "localhost",
    routes: {
      cors: {
        origin: ["*"],
      },
    },
  });

  // Basic route untuk testing
  server.route({
    method: "GET",
    path: "/",
    handler: () => {
      return {
        status: "success",
        message: "OpenMusic API V1 is running!",
        timestamp: new Date().toISOString(),
      };
    },
  });

  await server.start();
  console.log(`Server berjalan pada ${server.info.uri}`);
  return server;
};

process.on("unhandledRejection", (err) => {
  console.log(err);
  process.exit(1);
});

if (require.main === module) {
  init();
}

module.exports = { init };
