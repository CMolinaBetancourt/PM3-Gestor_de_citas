import express, { Application } from "express";
import { setUpServer } from "./routes/indexRouter";

// //import router from "./routes/indexRouter";

const server:Application = express();

setUpServer(server)

export default server;