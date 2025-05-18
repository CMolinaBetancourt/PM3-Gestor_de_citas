import { IAppointment, Status } from "../interfaces/AppointmentInterface";
import { getUserByIdService } from "./userService";
import {AppointmentScheduleDTO} from "../dtos/AppointmentsDTO"

const appointments: IAppointment[] = [];

let identificador: number = 1;


export const getAppointmentsService = async (): Promise<IAppointment[]> =>{
    return appointments
}

export const getAppointmentByIdService = async (id:number): Promise <IAppointment> => {
    const appointmentFound = appointments.find (app => app.id === id)
    if(!appointmentFound) throw Error (`La cita con id: ${id} no fue encontrada`)
    return appointmentFound
}

//valido si el usuario existe, si la app actual en su userId es igual al app que está ingresando en su userid, si el app actual en su hora es igual al appoinment en su hora que está ingresando. Y valido la fecha creo un new date con la app actual y obtengo el string de la fecha
export const scheduleAppointmentService = async (appointment: AppointmentScheduleDTO): Promise <IAppointment> => {
    const userFound = await getUserByIdService(appointment.userId)
    const appointmentFound = appointments.find (app => app.userId === appointment.userId && app.time === appointment.time && new Date(app.date.getTime())=== new Date(appointment.date.getTime()))
    if(!appointmentFound) throw Error (`La cita que se está intentado crear ya existe`)

    const newAppointment: IAppointment ={
        id: identificador++,
        date: appointment.date,
        time: appointment.time,
        status: Status.active,
        userId: userFound?.id || 0 // Solo porque se que el usuario existe
    }
    appointments.push(newAppointment)
    return newAppointment
}

export const cancelAppointmentService = async (id:number): Promise<void> => {
       const appointmentFound = await getAppointmentByIdService(id)
    appointmentFound.status = Status.cancelled
}

// Implementar una función que pueda retornar el arreglo completo de turnos.
// Implementar una función que pueda obtener el detalle de un turno por ID.
// Implementar una función que pueda crear un nuevo turno, siempre guardando, además, el ID del usuario que ha creado dicho turno. NO PUEDE HABER UN TURNO SIN ID DE USUARIO.
// Implementar una función que reciba el id de un turno específico y una vez identificado el turno correspondiente, cambiar su estado a “cancelled”.
