import { Router } from "express";
import {
  createUser,
  get_profile_cotroller,
  loginUser,
  update_profiler_controller,
} from "../controllers/uesr.controller.js";
import { upload_single } from "../middlewares/upload_single_img.middleware.js";
import { validate_jwt_token } from "../middlewares/validate_jwt_token.js";

const router = Router();
router.post("/signup", upload_single.single("profile"), createUser);
router.post("/login", loginUser);
router.get("/profile", validate_jwt_token, get_profile_cotroller);
router.patch(
  "/profile",
  validate_jwt_token,
  upload_single.single("profile"),
  update_profiler_controller
);
export default router;
