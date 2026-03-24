import { Router } from "express";
import {
  sendNote,
  updateNote,
  updatetitles,
  deleteNote,
} from "./note.service.js";

let router = Router();
router.post("/send-note", async (req, res) => {
  let sentData = await sendNote(req.body, req.headers);
  SuccessResponse({ res, message: "note sent", data: sentData });
});

router.put("/update-note", async (req, res) => {
    let updatedData = await updateNote(req.body, req.headers);
    SuccessResponse({ res, message: "note updated", data: updatedData });
});
router.patch("/update-titles", async (req, res) => {
  let updatedData = await updatetitles(req.body, req.headers);
  SuccessResponse({ res, message: "titles updated", data: updatedData });
});
router.delete("/delete-note", async (req, res) => {
  let deletedData = await deleteNote(req.body, req.headers);
  SuccessResponse({ res, message: "note deleted", data: deletedData });
})
export default router;
