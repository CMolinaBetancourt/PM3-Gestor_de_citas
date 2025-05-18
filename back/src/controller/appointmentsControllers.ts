import { Request, Response } from "express";
import {AppointmentRegisterDTO} from "../dtos/AppointmentsDTO"
import { IAppointment } from "../interfaces/AppointmentInterface";
import { cancelAppointmentService, getAppointmentByIdService, getAppointmentsService, registerAppointmentService} from "../services/appointmentsService";


export const getAppointmentsController = async (req: Request, res: Response): Promise<void> => {
  try {
    const appointments: IAppointment[]= await getAppointmentsService()
    res.status(200).json({
      message: "Listado de todos los turnos de todos los usuarios",
      data: appointments
    })
  } catch (error) {
    res.status(500).json({
      message: "Ocurrió un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}

export const getAppointmentByIdController = async (req: Request<{id:string}>, res: Response): Promise<void> => {
  try {
    const appointmentFound:IAppointment = await getAppointmentByIdService(parseInt(req.params.id,10))
    res.status(200).json({
      message: "Detalle de un turno específico",
      data: appointmentFound
    })
  } catch (error) {
    res.status(500).json({
      message: "Ocurrió un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}

export const registerAppointmentController = async (req: Request<unknown, unknown, AppointmentRegisterDTO>, res: Response): Promise<void> => {
  try {
    const appointmentCreated: IAppointment = await registerAppointmentService(req.body)
    res.status(200).json({
      message: "Un nuevo turno ha sido agendado",
      data: appointmentCreated
    })
  } catch (error) {
    res.status(500).json({
      message: "Ocurrió un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}

export const cancelAppointmentController = async (req: Request<{id:string}>, res: Response): Promise<void> => {
  try {
    await cancelAppointmentService(parseInt(req.params.id,10))
    res.status(200).json({
      message: "Cita cancelada con éxito",
    })
  } catch (error) {
    res.status(500).json({
      message: "Ocurrió un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}