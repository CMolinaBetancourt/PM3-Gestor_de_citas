import {Column, CreateDateColumn,Entity,JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn,} from "typeorm";
import { Credential } from "./Credential.entity";
import { Appointment } from "./Appointment.entity";

@Entity({
  name: "users", // para que no confunda mis usuarios con los de postgres
})
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({type: "varchar", length: 100, nullable: false})
  name: string;

  @Column({type: "varchar", length: 100, nullable: false, unique: true})
  email: string;

  @Column({type: "date", nullable: false})
  birthdate: Date;

  @Column({type: "integer", nullable: false, unique: true})
  nDni: number;

  @OneToOne(() => Credential, {cascade:true}) // si elimino la info de un usuario necesito que la credencial se elimine
  @JoinColumn() // para poder traer información de la otra tabla
  credentials: Credential;
  
  //El usuario se relaciona con cita 1 a N. appointment es una instancia de la entidad Appointment. appointment.user indica que en la entidad Appointment, debe haber una propiedad llamada user que referencia a la entidad User. Esta es la propiedad en la entidad User que se utilizará para almacenar (o acceder a) todas las citas (Appointment) asociadas a ese usuario.Appointment[] indica que será un arreglo de objetos Appointment, ya que un usuario puede tener múltiples citas.
  @OneToMany(() => Appointment, appointment => appointment.user)
  appointments: Appointment[];

  @CreateDateColumn()
  createAt?: Date

  @UpdateDateColumn()
  updateAt?: Date

  
}
