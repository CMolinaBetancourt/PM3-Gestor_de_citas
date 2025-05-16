import { Application, Router } from "express";
import express from "express";
import morgan from "morgan";
import cors from "cors";
import userRouter from "./userRouter";
import appointmentsRouter from "./appointmentsRouter"
// import usersappointment from "./appointmentRouter";

const router: Router = Router();

export const setUpServer = (server: Application) => {
  server.use(express.json()); // convierte el body en un objeto de javascript
  server.use(morgan("dev"));
  server.use(cors())
  server.use(router);
};

router.use("/users", userRouter);
router.use("/appointments", appointmentsRouter);

export default router;
