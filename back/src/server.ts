import express from "express";
import router from "./routes/indexRouter";

const server = express();

server.use(express.json());// convierte el body en un objero de javascript
server.use(router);

export default server;