import { Request, Response } from "express";

export const getTurns = (req: Request, res: Response) => {
  console.log("Obtener todos los turnos");
  res.send("Obtener todos los turnos");
};

export const getTurnbyId = (req: Request, res: Response) => {
  console.log("Obtener turno por id");
  res.send("Obtener turno por id");

};export const createTurn =  (req: Request, res: Response) => {
  console.log("Crear un nuevo turno");
  res.send("Crear un nuevo turno");
};

export const deleteTurn =  (req: Request, res: Response) => {
  console.log("Crear un nuevo turno");
  res.send("Cancelar un turno");
};