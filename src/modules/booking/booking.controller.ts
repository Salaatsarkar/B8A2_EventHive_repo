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

//!get event start
const getBookEventController = async(req: Request, res: Response, next: NextFunction) =>{
    try {

        const attendeeId = req.user!.id;

        const result = await bookingService.getBookEventTicketService(attendeeId);


        sendResponse(res,{
        statusCode: 200,
        success: true,
        message: "Bookings retrieved successfully",
        data: result
    })


        
    } catch (error) {
        return next(error);
    }

}
//!get event end


export const bookingController = {
    bookEventTicketsController,
    getBookEventController
}