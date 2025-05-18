import { Request, Response } from "express";
import {AppointmentScheduleDTO} from "../dtos/AppointmentsDTO"
import { IAppointment } from "../interfaces/AppointmentInterface";
import { cancelAppointmentService, getAppointmentByIdService, getAppointmentsService, scheduleAppointmentService } from "../services/appointmentsService";


export const getAppointmentsController = async (req: Request, res: Response): Promise<void> => {
  try {
    const appointments: IAppointment[]= await getAppointmentsService()
    res.status(200).json({
      message: "Obtener el listado de todos los turnos de todos los usuarios",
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
      message: "Obtener el detalle de un turno específico",
      data: appointmentFound
    })
  } catch (error) {
    res.status(500).json({
      message: "Ocurrió un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}

export const scheduleAppointmentController = async (req: Request<unknown, unknown, AppointmentScheduleDTO>, res: Response): Promise<void> => {
  try {
    const newAppointment: IAppointment = await scheduleAppointmentService(req.body)
    res.status(200).json({
      message: "Agendar un nuevo turno",
      data: newAppointment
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