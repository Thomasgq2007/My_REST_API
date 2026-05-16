import  express from "express";
import type { Request, Response } from "express";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Interfaz de usuario
interface User {
  id: number;
  name: string;
  phone: string;
}

// Base de datos temporal
// Base de datos temporal con 2 usuarios por defecto
const users: User[] = [
  {
    id: 1,
    name: "Pedrito",
    phone: "123456789"
  },
  {
    id: 2,
    name: "Daniela",
    phone: "987654321"
  }
];

// Ruta principal
app.get("/", (req: Request, res: Response) => {
  res.send("API funcionando 🚀");
});

// Crear usuario
app.post("/users", (req: Request, res: Response) => {
const { name, phone } = req.body as { name: string; phone: string };

  const maxId = users.length > 0 
    ? Math.max(...users.map(u =>u.id)) 
    : 0;

    const newUser: User = {
    id: (maxId + 1), 
    name,
    phone,
  };

  users.push(newUser);

  res.status(201).json({
    message: "Usuario creado",
    user: newUser,
  });
});

// Obtener usuarios
app.get("/users", (req: Request, res: Response) => {
  res.json(users);
});

// Consultar usuario individual
app.get("/users/:id", (req: Request, res: Response) => {
  const  id  = Number(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "Usuario no encontrado" });
  }

  res.json(user);
});

//Actualizar usuario
app.put("/users/:id", (req: Request, res: Response) => {
  const  id  = Number(req.params.id);
  const { name, phone } = req.body as { name: string; phone: string };

  const userIndex = users.findIndex((u) => u.id === id);

  const currentUser = users[userIndex];

  if (!currentUser) {
    return res.status(404).json({ message: "Usuario no encontrado" });
  }

  const updatedUser: User = { 
    id: currentUser.id, 
    name, 
    phone 
  };

  users[userIndex] = updatedUser;

  res.json({ message: "Actualizado", user: updatedUser });
});

//Eliminar usuario
app.delete("/users/:id", (req: Request, res: Response) => {
  const  id  = Number(req.params.id);
  const userIndex = users.findIndex((u) => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "Usuario no encontrado" });
  }
  const deletedUser = users.splice(userIndex, 1);

  res.json({
    message: "Usuario eliminado",
    user: deletedUser[0],
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});