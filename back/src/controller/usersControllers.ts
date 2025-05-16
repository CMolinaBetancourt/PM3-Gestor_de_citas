import { Request, Response } from "express";
import {UserRegisterDTO, UserLoginDTO} from "../dtos/UserDTO"

export const getUsersController = async (req: Request, res: Response): Promise<void> => {
  try {
    //await getUserService()
    res.status(200).json({
      message: "Obtener el listado de todos los usuarios",
      data: []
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
    //await getUserByIdService()
    res.status(200).json({
      message: "Obtener el detalle de un usuario específico",
      data: req.params.id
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
    //await registerUserService(req.body)
    res.status(200).json({
      message: "Registro de un nuevo usuario",
      data: req.body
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
    //await loginUserService(req.body)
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