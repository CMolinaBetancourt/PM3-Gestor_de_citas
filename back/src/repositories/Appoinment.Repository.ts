import { AppDataSource } from "../config/data-source";
import { Appointment } from "../entities/Appointment.entity";
import { CustomError } from "../utils/customeError";
import moment from 'moment-timezone';


const CANADA_TIMEZONE = 'America/Vancouver';

export const AppointmentRepository = AppDataSource.getRepository(Appointment).extend({
  validateAllowAppointment: function(date: Date, time: string): void {
    //const [hours, minutes] = time.split(':').map(Number);
    const nowInCanada = moment().tz(CANADA_TIMEZONE);

    const dateString = moment(date).format('YYYY-MM-DD');
    const appointmentDateTimeString = `${dateString} ${time}`;
    const appointmentMoment = moment.tz(appointmentDateTimeString, 'YYYY-MM-DD HH:mm', CANADA_TIMEZONE);

    if (appointmentMoment.isBefore(nowInCanada)) {
      throw new CustomError(400, `No se pueden agendar citas para fechas u horas pasadas`);
    }

    const thresholdForAnticipation = nowInCanada.clone().add(24, 'hours');
    if (appointmentMoment.isBefore(thresholdForAnticipation)) {
      throw new CustomError(400, `Las citas deben agendarse con al menos 24 horas de anticipación`);
    }

    const dayOfWeek = appointmentMoment.day();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      throw new CustomError(400, `No se pueden agendar citas los fines de semana`);
    }

    const appointmentHour = appointmentMoment.hour();
    if (appointmentHour < 9 || appointmentHour >= 17) {
      throw new CustomError(400, `Horario de atención para citas entre 9 a.m. y 5 p.m. Agende su cita en este horario`);
    }
  },

  validateExistingAppointment: async function (userId: number, date: Date, time: string): Promise<void>{
    const appointmentFound = await this.findOne({
        where:{
            user:{
                id: userId
            },
            time: time,
            date: date
        }
    })

    if(appointmentFound) throw new CustomError(400, `La cita con fecha: ${date} y hora ${time} ya existe para el usuario con id: ${userId}`)
  },


validateAllowCancellation: function(date: Date): void {
    const nowInCanada = moment().tz(CANADA_TIMEZONE);
    const appointmentMoment = moment(date).tz(CANADA_TIMEZONE).startOf('day'); 
    const dayBeforeAppointment = appointmentMoment.clone().subtract(1, 'day').endOf('day'); 
    if (nowInCanada.isAfter(dayBeforeAppointment)) {
    throw new CustomError(400, `La cita solo puede ser cancelada hasta el día anterior`);
    }
  }


});

//puedo extenderla- para fechas se recomienda librerias como Moment
// export const AppointmentRepository = AppDataSource.getRepository(Appointment).extend({ 
//   validateAllowAppointment: function(date: Date, time: string): void {
//     const [hours, minutes] = time.split(':').map(Number);
//     const appointmentDate = new Date(date);
//     appointmentDate.setHours(hours, minutes, 0, 0);  // UTC para evitar errores de zona
//     const today= new Date();

//     const appointmentDateInCanada = new Date(appointmentDate.getTime() - 7 * 60 * 60 * 1000);
//     const nowInCanada = new Date(new Date().getTime() - 7 * 60 * 60 * 1000);

//     const diffMilliseconds = today.getTime() - appointmentDate.getTime() ;
//     const diffInHours = diffMilliseconds / (1000 * 60 * 60);
//     if (diffInHours > 24) throw new CustomError(400, `Las citas deben agendarse con al menos 24 horas de anticipación`);
    
//        if(appointmentDateInCanada < nowInCanada){
//     throw new CustomError(400, `No se pueden agendar citas para fechas pasadas`)
//     }

    

//     const dayOfWeek = appointmentDateInCanada.getUTCDay();
//     if (dayOfWeek === 6 || dayOfWeek === 0) {
//       throw new CustomError(400, `No se pueden agendar citas los fines de semana`);
//     }

//     if (hours < 9 || hours > 17) {
//       throw new CustomError(400, `Las citas deben agendarse entre las 9 a.m. y las 5 p.m.`);
//     }
//   },



//   validateExistingAppointment: async function (userId: number, date: Date, time: string): Promise<void>{
//     const appointmentFound = await this.findOne({
//         where:{
//             user:{
//                 id: userId
//             },
//             time: time,
//             date: date
//         }
//     })

//     if(appointmentFound) throw new CustomError(400, `La cita con fecha: ${date} y hora ${time} ya existe para el usuario con id: ${userId}`)
// }
// })