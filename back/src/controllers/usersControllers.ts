import { Request, Response } from "express";

export const getUsers = (req: Request, res: Response) => {
  res.send("Obtener todos los usuarios");
};

export const getUserbyId = (req: Request, res: Response) => {
  res.send("Obtener un usuario por id");
};

export const createUser =  (req: Request, res: Response) => {
  res.send("Crear un nuevo usuario");
};

export const loginUser =  (req: Request, res: Response) => {
  res.send("Logear un usuario");
};