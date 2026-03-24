import mongoose from "mongoose";

let noteShema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    validate: {
      validator: function (value) {
        return value !== value.toUpperCase();
      },
      message: "Title cannot be entirely uppercase",
    },
  },
  content: {
    type: String,
    required: true,
  },
  userId: {
    type: mongoose.ObjectId,
    ref: "User",
    required: true,
  },
});

export const noteModel = mongoose.model("Note", noteShema);
