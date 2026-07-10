import { Request, Response } from "express";
import bcrypt from "bcrypt";
import User from "../models/user";
import { generateToken } from "../utils/jwt";
import { AuthRequest } from "../middlewares/auth.middleware";

export const register = async (req: Request, res: Response): Promise<void> => {  
  try {
    const { name, email, password } = req.body; // los datos que nos envio el usuario

    if (!name || !email || !password) { // si falta algunos de estos datos
      res.status(400).json({ message: "Todos los campos son requeridos" });
      return;
    }

    const existingUser = await User.findOne({ email }); // buscamos si ya existe el email que nos dieron ( linea 8 )

    if (existingUser) { // si existe mandamos error
      res.status(409).json({ message: "El correo ya está registrado" }); // 
      return;
    }

    const user = await User.create({ name, email, password }); // creamos al usuario y es cuando se llama al .save y se encripta contraseña

    res.status(201).json({ // regresamos de que fue creado
      message: "Usuario registrado correctamente",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Error al registrar el usuario", error });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body; // solo necesitamos el email y contraseña

    if (!email || !password) { // si no nos la mando el usuario
      res.status(400).json({ message: "Email y contraseña son requeridos" });
      return;
    }

    const user = await User.findOne({ email }); // buscamos a un usuario con ese email

    if (!user) { // si no existe usuario con ese email
      res.status(401).json({ message: "Credenciales inválidas" });
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password); // comparamos contraseña

    if (!isPasswordValid) {
      res.status(401).json({ message: "Credenciales inválidas" });
      return;
    }

    const token = generateToken({ // generamos el jwt
    id: user._id.toString(),
    email: user.email,
    role: user.role,
    });

    res.status(200).json({ token });
  } catch (error) {
    res.status(500).json({ message: "Error al iniciar sesión", error });
  }
};

export const me = async (req: AuthRequest, res: Response): Promise<void> => { // regresamos la informacion del usuario
  res.status(200).json({
    message: "Usuario autenticado",
    user: {
      id: req.user?.id,
      email: req.user?.email,
      role: req.user?.role,
    },
  });
};