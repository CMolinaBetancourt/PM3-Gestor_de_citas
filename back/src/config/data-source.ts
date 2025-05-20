import { DataSource, Repository } from "typeorm";
import { config } from "./envs";
import { Credential } from "../entities/Credential.entity";
import { User } from "../entities/User.entity";
import { Appointment } from "../entities/Appointment.entity";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: config.DB_HOST,
  port: config.DB_PORT,
  username: config.DB_USERNAME,
  password: config.DB_PASSWORD,
  database: config.DB_NAME,
  synchronize: config.DB_SYNC,
  dropSchema: config.DB_DROPSCHEMA,
  logging: config.DB_LOGG,
  entities: ["src/entities/**/*.ts"],
});

export const UserModel: Repository<User> = AppDataSource.getRepository(User)
export const CredentialModel: Repository<Credential> = AppDataSource.getRepository(Credential)
export const AppointmentModel: Repository<Appointment> = AppDataSource.getRepository(Appointment)