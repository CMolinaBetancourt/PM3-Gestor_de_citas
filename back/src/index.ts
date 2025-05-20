import { config } from "./config/envs";
import server from "./server";
import "reflect-metadata";
import { AppDataSource } from "./config/data-source";


AppDataSource.initialize()
  .then(() => {
    console.log("Conexión a la base de datos realizada con éxito");
    server.listen(config.PORT, () => {
      console.log(` Server listening on port ${config.PORT}`);
    });
  })
  .catch((error) => {
    console.error(`Error al conectar a la base de datos: ${error}`);
  });
