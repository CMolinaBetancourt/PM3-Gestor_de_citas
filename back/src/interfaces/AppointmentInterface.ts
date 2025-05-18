export interface IAppointment {
  id: number,
  date: Date,
  time: string,
  status: Status,
  userId: number,
 
}

// Para llamar el enum funciona como un objeto Status.active o Status.cancelled
export enum Status {
  active = "active",
  cancelled = "cancelled",
}
