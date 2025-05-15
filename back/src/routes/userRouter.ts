import { Request, Response, Router } from "express";
import { getUsersController, getUserByIdController } from "../controller/usersControllers";

const userRouter: Router = Router();

userRouter.get("/", (req: Request, res: Response): Promise<void> => getUsersController(req, res));
userRouter.get("/:id", (req: Request<{id: string}>, res: Response) => getUserByIdController(req, res));


export default userRouter;
