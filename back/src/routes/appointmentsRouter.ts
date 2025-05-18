import { Request, Response, Router } from "express";
import {AppointmentRegisterDTO} from "../dtos/AppointmentsDTO"
import {getAppointmentsController,getAppointmentByIdController,cancelAppointmentController, registerAppointmentController} from "../controller/appointmentsControllers"


const appointmentsRouter: Router = Router();

appointmentsRouter.get("/", (req: Request, res: Response): Promise<void> => getAppointmentsController(req, res));
appointmentsRouter.get("/:id", (req: Request<{id: string}>, res: Response) => getAppointmentByIdController(req, res));
appointmentsRouter.post("/schedule", (req: Request<unknown, unknown, AppointmentRegisterDTO>, res: Response) => registerAppointmentController(req, res));
appointmentsRouter.put("/cancel/:id", (req: Request<{id: string}>, res: Response) =>cancelAppointmentController(req, res));


export default appointmentsRouter;


// GET /appointments => Obtener el listado de todos los turnos de todos los usuarios.
// GET /appointments/:id => Obtener el detalle de un turno específico.
// POST /appointments/schedule => Agendar un nuevo turno.
// PUT /appointments/cancel/:id => Cambiar el estatus de un turno a "cancelled".