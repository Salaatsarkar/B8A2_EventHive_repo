import type { NextFunction, Request, Response } from "express";
import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";

const createEventController = async(req: Request, res: Response, next: NextFunction) =>{

    try {


         const reqBody = req.body;
         const organizer_id = req.user!.id;

        const result = await eventService.createEventService(reqBody,organizer_id);

        sendResponse(res,{
            statusCode: 201,
            success: true,
            message: "Event created successfully",
            data: result
        })
        
    } catch (error) {
        next(error);
    }


}

export const eventController = {
    createEventController
}