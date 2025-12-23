/* eslint-disable no-undef */
const Hapi = require("@hapi/hapi");
const routes = require("./routes");
require("dotenv").config();

const startServer = async () => {
  const server = Hapi.server({
    port: process.env.PORT,
    host: process.env.NODE_ENV !== 'production' ? 'localhost' : '0.0.0.0',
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
    //process.exit(1);
  }
};

// process.on("unhandledRejection", (err) => {
//   console.error("unhandled Rejection: ", err);
//   process.exit(1);
// });

startServer();
