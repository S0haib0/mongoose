import { Router } from "express";
import {
  login,
  signUp,
  updateUser,
  deleteUser,
  getUserById,
} from "./user.service.js";
import { SuccessResponse } from "../../common/utils/responses/success.response.js";

let router = Router();

router.post("/signup", async (req, res) => {
  let addedData = await signUp(req.body);
  SuccessResponse({ res, message: "user added", data: addedData });
});
router.get("/login", async (req, res) => {
  let userData = await login(req.body);
  SuccessResponse({ res, message: "user logged in", data: userData });
});
router.patch("/update", async (req, res) => {
  let userData = await updateUser(req.body);
  SuccessResponse({ res, message: "user updated", data: userData });
});
router.delete("/delete-user", async (req, res) => {
  let userData = await deleteUser(req.body.id);
  SuccessResponse({ res, message: "user deleted", data: userData });
});
router.get("/get-user-by-id", async (req, res) => {
  let userData = await getUserById(req.headers);
  SuccessResponse({ res, message: "user found", data: userData });
});

export default router;
