import jwt from "jsonwebtoken";
import { env } from "../../../config/config.service.js";
import { noteModel } from "../../database/models/notes.model.js";

export const sendNote = async (data, headers) => {
  let { title, content } = data;
  let { authorization } = req.headers;
  let decoded = jwt.verify(authorization, env.secret);
  let note = await noteModel.insertOne({
    title,
    content,
    userId: decoded.id,
  });
  return note;
};

export const updateNote = async (data, headers) => {
  let { title, content } = data;
  let { authorization } = req.headers;
  let decoded = jwt.verify(authorization, env.secret);
  let note = await noteModel.findOneAndUpdate(
    { userId: decoded.id },
    { title, content },
    { new: true, runValidators: true },
  );
  return note;
};
export const updatetitles = async (data, headers) => {
  let { title } = data;
  let { authorization } = req.headers;
  let decoded = jwt.verify(authorization, env.secret);
  let note = await noteModel.findByIdAndUpdate(
    { userId: decoded.id },
    { title },
    { new: true, runValidators: true },
  );
  return note;
};

export const deleteNote = async (data, headers) => {
  let { id } = data;
  let { authorization } = req.headers;
  let decoded = jwt.verify(authorization, env.secret);
  let note = await noteModel.findByIdAndDelete({ _id: id, userId: decoded.id });
  return note;
};
