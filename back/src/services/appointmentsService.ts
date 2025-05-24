import { Status } from "../interfaces/AppointmentInterface";
import { getUserByIdService } from "./userService";
import {AppointmentRegisterDTO} from "../dtos/AppointmentsDTO"
import { AppointmentRepository } from "../repositories/Appoinment.Repository";
import { Appointment } from "../entities/Appointment.entity";
import { CustomError } from "../utils/customeError";

export const getAppointmentsService = async(): Promise<Appointment[]> => {
  const appointments: Appointment[] = await AppointmentRepository.find()
  if(appointments.length === 0) throw new CustomError(404, `No hay citas registradas`)
    return appointments
}

export const getAppointmentByIdService = async (id:number): Promise <Appointment> => {
    const appointmentFound = await AppointmentRepository.findOne ({
        where:{
            id
        }
    })
    if(!appointmentFound) throw Error (`La cita con id: ${id} no fue encontrada`)
    return appointmentFound
}

//valido si el usuario existe, si la app actual en su userId es igual al app que está ingresando en su userid, si el app actual en su hora es igual al appoinment en su hora que está ingresando. Y valido la fecha creo un new date con la app actual y obtengo el string de la fecha
export const registerAppointmentService = async (appointment: AppointmentRegisterDTO): Promise <Appointment> => {
    
    await getUserByIdService(appointment.userId)
    AppointmentRepository.validateAllowAppointment(appointment.date, appointment.time)
    await AppointmentRepository.validateExistingAppointment(appointment.userId, appointment.date, appointment.time)

    const newAppointment = AppointmentRepository.create({
        date: appointment.date, 
        time: appointment.time,
        user:{
            id:appointment.userId
        }
    })
    return await AppointmentRepository.save(newAppointment)
}

export const cancelAppointmentService = async (id:number): Promise<void> => {
    const appointmentFound = await AppointmentRepository.findOne({
    where:{
            id
        }
    })
    if(!appointmentFound) throw new CustomError (400, `La cita con id: ${id} no existe`)
    AppointmentRepository.validateAllowCancellation(appointmentFound.date)
    appointmentFound.status = Status.cancelled
    await AppointmentRepository.save(appointmentFound)
}

// Implementar una función que pueda retornar el arreglo completo de turnos.
// Implementar una función que pueda obtener el detalle de un turno por ID.
// Implementar una función que pueda crear un nuevo turno, siempre guardando, además, el ID del usuario que ha creado dicho turno. NO PUEDE HABER UN TURNO SIN ID DE USUARIO.
// Implementar una función que reciba el id de un turno específico y una vez identificado el turno correspondiente, cambiar su estado a “cancelled”.
