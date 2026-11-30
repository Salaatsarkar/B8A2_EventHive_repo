import { Router } from "express";
import { authController } from "./auth.controller";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types/type";

const router = Router();

router.post("/signup", auth(USER_ROLE.attendee, USER_ROLE.organizer),authController.signUpUserController)


export const authRouter = router;