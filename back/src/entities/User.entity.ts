import {Column, CreateDateColumn,Entity,JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn,} from "typeorm";
import { Credential } from "./Credential.entity";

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

  @OneToOne(() => Credential, {cascade:true})
  @JoinColumn() // para poder traer información de la otra tabla
  credentials: Credential;
  
  @CreateDateColumn()
  createAt?: Date

  @UpdateDateColumn()
  updateAt?: Date

  //@OneToMany(() => Appointment)
  //appointments: Appointment[];
}
