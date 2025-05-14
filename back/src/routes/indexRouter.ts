import { Router } from "express";
import usersRouter from "../routes/usersRouter";
import usersTurns from "../routes/turnsRouter";


const router: Router = Router();

router.use("/users", usersRouter);
router.use("/turns", usersTurns);

export default router;