import { Router } from "express";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types/type";
import { bookingController } from "./booking.controller";

const router = Router();

router.post("/", auth(USER_ROLE.attendee, USER_ROLE.organizer), bookingController.bookEventTicketsController);

router.get("/", auth(USER_ROLE.attendee,USER_ROLE.organizer),bookingController.getBookEventController);

router.patch("/:id/cancel", auth(USER_ROLE.attendee,USER_ROLE.organizer),bookingController.cancelBookEventController);


export const bookingRouter = router;        