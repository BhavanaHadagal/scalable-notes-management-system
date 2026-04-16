import express from "express"
import {
  registerUser,
  loginUser
} from "../controllers/authController.js";
import validate from "../middleware/validateMiddleware.js";
import {
  registerValidation,
  loginValidation
} from "../validations/authValidation.js";

const router = express.Router();

router.post("/register", registerValidation, validate, registerUser);
router.post("/login", loginValidation, validate, loginUser);

export default router;