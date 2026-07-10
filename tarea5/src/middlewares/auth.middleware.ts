import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";

export interface AuthRequest extends Request { // el objeto request no tiene user, asi que nosotros la tenemos que poner
  user?: { // se lo agregamos como opcional porque no todos los request tendran usuario
    id: string;
    email: string;
    role: string;
  };
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization; // obtenemos el header de autorizacion 

    if (!authHeader || !authHeader.startsWith("Bearer ")) { // verificamos que nos lo mandó y que tenga el formato
      res.status(401).json({ message: "Token no proporcionado o formato inválido" });
      return;
    }

    const token = authHeader.split(" ")[1]; // separamos el authHeader con comas ["Bearer", "asdnawd"] y tomamos el indice 1

    const decoded = verifyToken(token); // verificamos que el token sea valido para regresar el payload decodificado

    req.user = decoded; // le asignamos la informacion del usuario al objeto 

    next();
  } catch (error) {
    res.status(401).json({ message: "Token inválido o expirado" });
  }
};