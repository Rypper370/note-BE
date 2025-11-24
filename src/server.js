const Hapi = require("@hapi/hapi");
const routes = require("./routes");

const startServer = async () => {
  const server = Hapi.server({
    port: 9000,
    host: "localhost",
    routes: {
      cors: {
        origin: ["*"],
        credentials: true,
      },
    },
  });

  server.route(routes);
  
  try {
    await server.start();
    console.log(`Server running at: ${server.info.uri}`);
  } catch (err) {
    console.error("Gagal menjalankan server", err);
    process.exit(1);
  }
};

process.on("unhandledRejection", (err) => {
  console.error("unhandled Rejection: ", err);
  process.exit(1);
});

startServer();
