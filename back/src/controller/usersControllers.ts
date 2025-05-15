import { Request, Response } from "express";


export const getUsersController = async (req: Request, res: Response): Promise<void> => {
  try {
    //await getUserService()
    res.status(200).json({
      msg: "Obtener el listado de todos los usuarios",
      data: []
    })
  } catch (error) {
    res.status(500).json({
      msg: "ocurrio un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}

export const getUserByIdController = async (req: Request<{id:string}>, res: Response): Promise<void> => {
  try {
    //await getUserByIdService()
    req.params.id
    res.status(200).json({
      msg: "Obtener el detalle de un usuario específico",
      data: {}
    })
  } catch (error) {
    res.status(500).json({
      msg: "ocurrio un error",
      error: error instanceof Error ? error.message : "Error desconocido"
    })
  }
}



// export const createUserController = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const info = await createUserService(req.body)
//     res.status(200).json({
//       msg: "aqui esta la informacion del usuario creado",
//       data: info
//     })
//   } catch (error) {
//     res.status(500).json({
//       msg: "ocurrio un error",
//       error: error
//     })
//   }
// }