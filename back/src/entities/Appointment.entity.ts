import {Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn} from "typeorm";
import { User } from "./User.entity";
import { Status } from "../interfaces/AppointmentInterface";


@Entity("appointments")
export class Appointment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({type: "date", nullable: false})
  date: Date;

  @Column({type: "varchar", length: 5,  nullable: false})
  time: string;

  @Column({type: "varchar", length: 10,  nullable: false, default: Status.active})
  status: Status;


  //La relación de appointments es con la tabla de usuarios. Un user puede tener muchas citas. Cada usuario se va a registrar en el user.appointments y no puede ser nulo. Traigo la información de user
  @ManyToOne(() => User, user => user.appointments, {nullable:false})
  @JoinColumn()
  user: User;
  
  @CreateDateColumn()
  createAt?: Date
  
  @UpdateDateColumn()
  updateAt?: Date
}
