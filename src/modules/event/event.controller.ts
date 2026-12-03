import type { NextFunction, Request, Response } from "express";
import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";

//* create events start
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
//* create events end

//! get all event controller start
const getAllEventsController = async(req: Request, res: Response, next: NextFunction) =>{
    try {

        const searchEvent = typeof req.query.search === "string"
                            ? req.query.search.trim()
                            : undefined;

        const eventsData = await eventService.getAllEventsService(searchEvent);

        sendResponse(res,{
            statusCode: 200,
            success: true,
            message: "Events retrieved successfully",
            data: eventsData
        })

        
    } catch (error) {
        return next(error)
    }

}
//! get all event controller end

export const eventController = {
    createEventController,
    getAllEventsController
}