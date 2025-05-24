import { Request, Response } from "express";
import {UserRegisterDTO, UserLoginDTO, UserDTO} from "../dtos/UserDTO"
import { getUserByIdService, getUserService, loginUserService, registerUserService,  } from "../services/userService";
import { User } from "../entities/User.entity";
import { PostgresError } from "../interfaces/PostgresErrorInterface";


export const getUsersController = async (req: Request, res: Response): Promise<void> => {
  try {
    const users: UserDTO[] = await getUserService()
    res.status(200).json({
      message: "Listado de todos los usuarios",
      data: users
    })
  } catch (error) {
    res.status(500).json({
      message: "Ocurrió un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}

export const getUserByIdController = async (req: Request<{id:string}>, res: Response): Promise<void> => {
  try {
    const userFound: UserDTO | undefined = await getUserByIdService(parseInt(req.params.id,10))
    res.status(200).json({
      message: "El usuario fue encontrado",
      data: userFound
    })
  } catch (error) {
    res.status(404).json({
      message: "Ocurrió un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}

export const registerUserController = async (req: Request<unknown, unknown, UserRegisterDTO>, res: Response): Promise<void> => {
  try {
    const newUser: User = await registerUserService(req.body)
    res.status(201).json({
      message: "El registro del usuario, se realizó con éxito",
      data: newUser?.email
    })
  } catch (error) {
    const err = error as PostgresError
    res.status(400).json({
      message: "Ocurrió un error",
      error: error instanceof Error ? err.detail ? err.detail : err.message : "Error desconocido"
    })
  }
}

export const loginUserController = async (req: Request<unknown, unknown, UserLoginDTO>, res: Response): Promise<void> => {
  try {
   const user: User | null = await loginUserService(req.body)
    res.status(200).json({
      message: "Usuario logueado en la aplicación",
      login:true,
      user: user
    })
  } catch (error) {
    res.status(400).json({
      message: "Ocurrió un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}