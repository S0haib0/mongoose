import dotenv from "dotenv";
dotenv.config({ path: "config/.env" });

const port = process.env.PORT;
const mongoUri = process.env.MOGNGO_DB_URI;
const secret = process.env.KEY;
const salt=process.env.SALT;


export const env = {
  port,
  mongoUri,
  salt,
  secret,
};
