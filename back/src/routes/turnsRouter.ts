import { Router } from "express";
import { getTurns, getTurnbyId, createTurn, deleteTurn} from "../controllers/turnsControllers";

const router: Router = Router();

router.get("/", getTurns);

router.get("/:id", getTurnbyId);

router.post("/schedule", createTurn);

router.put("/cancel", deleteTurn);

export default router;