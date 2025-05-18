import { Request, Response } from "express";
import {UserRegisterDTO, UserLoginDTO, UserDTO} from "../dtos/UserDTO"
import { getUserByIdService, getUserService, registerUserService,  } from "../services/userService";
import { Iuser } from "../interfaces/UserInterface";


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
      message: "Detalle de un usuario específico",
      data: userFound
    })
  } catch (error) {
    res.status(500).json({
      message: "Ocurrió un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}

export const registerUserController = async (req: Request<unknown, unknown, UserRegisterDTO>, res: Response): Promise<void> => {
  try {
    const newUser: Iuser = await registerUserService(req.body)
    res.status(200).json({
      message: "El registro de un nuevo usuario, se realizó con éxito",
      data: newUser
    })
  } catch (error) {
    res.status(500).json({
      message: "Ocurrió un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}

export const loginUserController = async (req: Request<unknown, unknown, UserLoginDTO>, res: Response): Promise<void> => {
  try {
    //= await loginUserService(req.body)
    res.status(200).json({
      message: "Login del usuario en la aplicación",
      data: req.body
    })
  } catch (error) {
    res.status(500).json({
      message: "Ocurrió un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}