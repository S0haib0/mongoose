import express from "express";
import { env } from "../config/config.service.js";
import { connection } from "./database/connection.js";
import userRouter from "./modules/user/user.controller.js";
import noteRouter from "./modules/note/note.controller.js";

export default async () => {
  const app = express();
  app.use(express.json());
  app.use("/users", userRouter);
  app.use("/notes", noteRouter);
  await connection();
  app.get("/", (req, res) => res.json("fol el fol"));

  app.listen(env.port, () =>
    console.log(`Server is running on port ${env.port}`),
  );
};
