import jwt from "jsonwebtoken";

export interface JwtPayload { // informacion que se guardara en el token
  id: string;
  email: string;
  role: string;
} // estos datos los usaremos para indentificar al usuario y sus permisos

// payload es el contenido de datos que hay dentro de jwt (yo decido que guardar ahi)
export const generateToken = (payload: JwtPayload): string => { 
  const secret = process.env.JWT_SECRET as string; // le decimos a ty que es un string el jwt secret (.env)
  const expiresIn = process.env.JWT_EXPIRES_IN || "1h"; // si no existe el token expira en una hora

  return jwt.sign(payload, secret, { expiresIn } as jwt.SignOptions); // es la funcion que crea el token
};

export const verifyToken = (token: string): JwtPayload => {
  const secret = process.env.JWT_SECRET as string;

  return jwt.verify(token, secret) as JwtPayload;
};