//Las interfaces es lo que voy a guardar en la base de datos
export interface Iuser {
  id: number,
  name: string,
  email: string,
  birthdate: Date,
  nDni: number,
  credentialsId: number,
}
