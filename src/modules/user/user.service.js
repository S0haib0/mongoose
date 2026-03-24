import { hash } from "bcrypt";
import {
  ConflictException,
  NotFoundException,
} from "../../common/utils/responses/error.response.js";
import { userModel } from "../../database/models/user.model.js";
import jwt from "jsonwebtoken";
import { env } from "../../../config/config.service.js";
import { generateHash, compareHash } from "../../common/hash/hash.js";

export const signUp = async (data) => {
  let { name, email, password, phone, age } = data;
  let existUser = await userModel.findOne({ email });
  if (existUser) {
    return ConflictException({ message: "user already exists" });
  }
  let hashedPassword = await generateHash(password);
  let newUser = await userModel.insertOne({
    name,
    email,
    password: hashedPassword,
    phone,
    age,
  });
  return newUser;
};

export const login = async (data) => {
  let { email, password } = data;
  let existUser = await userModel.find({ email, password });
  if (existUser) {
    const isMatched = await compareHash(password, existUser.password);
    if (isMatched) {
      let token = jwt.sign({ id: existUser._id }, env.secret, {
        expiresIn: "1h",
      });
      return { existUser, token };
    }
  }
  return NotFoundException({ message: "user not found" });
};

export const updateUser = async (data) => {
  let { id, firstName } = data;
  let user = await userModel.findOneAndUpdate(
    id,
    { firstName },
    { new: true, runValidators: true },
  );
  return user;
};

export const deleteUser = async (id) => {
  return await userModel.findByIdAndDelete(id);
};

export const getUserById = async (headers) => {
  let { authorization } = headers;
  let decoded = jwt.verify(authorization, env.secret);
  return await userModel.findById(decoded.id);
};
