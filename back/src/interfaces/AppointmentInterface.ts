export interface IAppointment {
  id: number,
  date: Date,
  time: string,
  userId: number,
  status: Status,
}

// Para llamar el enum funciona como un objeto Status.active o Status.cancelled
export enum Status {
  active = "active",
  cancelled = "cancelled",
}
