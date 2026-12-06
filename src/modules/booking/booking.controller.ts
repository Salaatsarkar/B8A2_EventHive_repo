import type { NextFunction, Request, Response } from "express";

import sendResponse from "../../utils/sendResponse";
import { bookingService } from "./booking.service";

const bookEventTicketsController = async(req: Request, res: Response, next: NextFunction) =>{

    try {

        const reqBody = req.body;
        const attendee_id = req.user!.id;

        const bookTicket = await bookingService.bookEventTicketsService(reqBody, attendee_id);

    sendResponse(res,{
        statusCode: 201,
        success: true,
        message: "Tickets booked successfully",
        data: bookTicket
    })
        
    } catch (error) {
       return next(error);
    }


}


export const bookingController = {
    bookEventTicketsController
}