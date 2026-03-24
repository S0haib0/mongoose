import mongoose from "mongoose";
import { env } from "../../config/config.service.js";

export const connection = async () => {
  await mongoose
    .connect(env.mongoUri)
    .then(() => {
      console.log("Database connected");
    })
    .catch((err) => {
      console.log(err);
    });
};
