import express, { type Application } from "express";
import { authRouter } from "./modules/auth/auth.route";
import globalErrorHandler from "./middleware/error.middleware";
import { eventRouter } from "./modules/event/event.route";
import { bookingRouter } from "./modules/booking/booking.route";

const app : Application = express();

//! All Middleware start
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended: true}));

app.use("/api/v1/auth",authRouter);

app.use("/api/v1/events",eventRouter);

app.use("/api/v1/bookings", bookingRouter);




app.use(globalErrorHandler);


//! All Middleware end

export default app;

