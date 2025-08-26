const Hapi = require("@hapi/hapi");

const init = async () => {
  const server = Hapi.server({
    port: 5000,
    host: "localhost",
    routes: {
      cors: {
        origin: ["*"],
      },
    },
  });

  // Test routes tanpa database
  server.route([
    {
      method: "GET",
      path: "/",
      handler: (request, h) => {
        return {
          status: "success",
          message: "OpenMusic API V1 is running!",
        };
      },
    },
    {
      method: "POST",
      path: "/albums",
      handler: (request, h) => {
        return h
          .response({
            status: "success",
            message: "Album endpoint is working",
            data: { albumId: "test-album-id" },
          })
          .code(201);
      },
    },
    {
      method: "GET",
      path: "/albums/{id}",
      handler: (request, h) => {
        return {
          status: "success",
          data: {
            album: {
              id: request.params.id,
              name: "Test Album",
              year: 2023,
              songs: [],
            },
          },
        };
      },
    },
    {
      method: "PUT",
      path: "/albums/{id}",
      handler: (request, h) => {
        return {
          status: "success",
          message: "Album berhasil diperbarui",
        };
      },
    },
    {
      method: "DELETE",
      path: "/albums/{id}",
      handler: (request, h) => {
        return {
          status: "success",
          message: "Album berhasil dihapus",
        };
      },
    },
    {
      method: "POST",
      path: "/songs",
      handler: (request, h) => {
        return h
          .response({
            status: "success",
            message: "Song endpoint is working",
            data: { songId: "test-song-id" },
          })
          .code(201);
      },
    },
    {
      method: "GET",
      path: "/songs",
      handler: (request, h) => {
        return {
          status: "success",
          data: {
            songs: [
              {
                id: "song-1",
                title: "Test Song",
                performer: "Test Artist",
              },
            ],
          },
        };
      },
    },
    {
      method: "GET",
      path: "/songs/{id}",
      handler: (request, h) => {
        return {
          status: "success",
          data: {
            song: {
              id: request.params.id,
              title: "Test Song",
              year: 2023,
              performer: "Test Artist",
              genre: "Test Genre",
              duration: 180,
              albumId: null,
            },
          },
        };
      },
    },
    {
      method: "PUT",
      path: "/songs/{id}",
      handler: (request, h) => {
        return {
          status: "success",
          message: "Lagu berhasil diperbarui",
        };
      },
    },
    {
      method: "DELETE",
      path: "/songs/{id}",
      handler: (request, h) => {
        return {
          status: "success",
          message: "Lagu berhasil dihapus",
        };
      },
    },
  ]);

  await server.start();
  console.log("Server running on %s", server.info.uri);
};

process.on("unhandledRejection", (err) => {
  console.log(err);
  process.exit(1);
});

init();
