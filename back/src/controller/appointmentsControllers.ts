import { Request, Response } from "express";
import {AppointmentScheduleDTO} from "../dtos/AppointmentsDTO"


export const getAppointmentsController = async (req: Request, res: Response): Promise<void> => {
  try {
    //await getAppointmentsService()
    res.status(200).json({
      message: "Obtener el listado de todos los turnos de todos los usuarios",
      data: []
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
    //await getAppointmentByIdService()
    res.status(200).json({
      message: "Obtener el detalle de un turno específico",
      data: req.params.id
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
    //await scheduleAppointmentService(req.body)
    res.status(200).json({
      message: "Agendar un nuevo turno",
      data: req.body
    })
  } catch (error) {
    res.status(500).json({
      message: "Ocurrió un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}

export const cancelStatusAppointmentController = async (req: Request<{id:string}>, res: Response): Promise<void> => {
  try {
    //await cancelStatusAppointmentService()
    res.status(200).json({
      message: "Cambiar el estatus de un turno a 'cancelled'",
      data: req.params.id
    })
  } catch (error) {
    res.status(500).json({
      message: "Ocurrió un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}