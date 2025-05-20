// import {Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn} from "typeorm";
// import { User } from "./User.entity";

// export enum Status {
//   active = "active",
//   cancelled = "cancelled",
// }

// @Entity()
// export class Appointment {
//   @PrimaryGeneratedColumn()
//   id: number;

//   @Column({type: "date", nullable: false})
//   date: Date;

//   @Column({type: "time", nullable: false})
//   time: string;

//   @Column({type: "enum"})
//   status: Status;

//   @ManyToOne(() => User)
//   @JoinColumn()
//   user: User;
  
//   @CreateDateColumn()
//   createAt?: Date
  
//   @UpdateDateColumn()
//   updateAt?: Date
// }
