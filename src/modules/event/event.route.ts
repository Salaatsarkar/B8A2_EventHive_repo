import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types/type";

const router = Router();

router.post("/",auth(USER_ROLE.organizer),eventController.createEventController);

router.get("/", eventController.getAllEventsController);

router.get("/:id", eventController.getSingleEventController);

router.patch("/:id",auth(USER_ROLE.organizer),eventController.updateEventController);

router.delete("/:id", auth(USER_ROLE.organizer), eventController.eventDeleteController);


export const eventRouter = router;