import { env } from "../../../config/config.service.js";
import { hash, compare } from "bcrypt";
export const generateHash = async (planeText) => {
  const hashedPassword = await hash(planeText, + env.salt);
  return hashedPassword;
};
export const compareHash = async (planeText, hashedPassword) => {
  const isMatched = await compare(planeText, hashedPassword);
  return isMatched;
};
