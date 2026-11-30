import { Router } from "express";
import { authController } from "./auth.controller";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types/type";

const router = Router();

router.post("/signup",authController.signUpUserController)

router.post("/login", authController.logInUserController)


export const authRouter = router;