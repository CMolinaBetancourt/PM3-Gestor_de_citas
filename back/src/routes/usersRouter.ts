import { Router } from "express";
import { getUsers, getUserbyId, createUser, loginUser } from "../controllers/usersControllers";

const router: Router = Router();

router.get("/", getUsers);

router.get("/:id", getUserbyId);

router.post("/register", createUser);

router.post("/login", loginUser);

export default router;
