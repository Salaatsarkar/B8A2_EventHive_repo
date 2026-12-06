import { Router } from "express";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types/type";
import { bookingController } from "./booking.controller";

const router = Router();

router.post("/", auth(USER_ROLE.attendee, USER_ROLE.organizer), bookingController.bookEventTicketsController)


export const bookingRouter = router;