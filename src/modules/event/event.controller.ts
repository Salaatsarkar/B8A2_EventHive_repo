import type { NextFunction, Request, Response } from "express";
import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";
import { AppError } from "../../middleware/error.middleware";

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

//? get single event controller start
const getSingleEventController = async(req: Request, res: Response, next: NextFunction) =>{

    try {

        const eventId = Number(req.params.id);
        if(!Number.isSafeInteger(eventId) || eventId <=0){

            throw new AppError(400,[{
                field: "id",
                message: "The provided ID is not a valid event ID."

            }],"invalid id")
        }

        const eventData = await eventService.getSingleEventService(eventId);

         sendResponse(res,{
            statusCode: 200,
            success: true,
            message: "Event retrieved successfully",
            data: eventData
        })
        
    } catch (error) {
        return next(error);
    }

}
//? get single event controller end

//* update event controller start
const updateEventController = async(req: Request, res: Response, next: NextFunction) =>{
    try {

        const reqBody = req.body;
        const organizer_id = req.user!.id;
        const eventId = Number(req.params.id);
        const updateEvent = await eventService.updateEventService(reqBody,organizer_id,eventId);

       sendResponse(res,{
        statusCode:200,
        success : true,
        message : "Event updated successfully",
        data: updateEvent
       })

        
    } catch (error) {
       return next(error);
    }

}

//* update event controller end


//*delete event controller start
const eventDeleteController = async(req: Request, res: Response, next: NextFunction) =>{

    try {
        const eventId =Number(req.params.id); 
    const organizer_id = req.user!.id;

    const deleteEvent = await eventService.eventDeleteService(eventId,organizer_id);

    sendResponse(res,{
        statusCode: 200,
        success: true,
        message: "Event deleted successfully",
        data:null
    })
        
    } catch (error) {
       return next(error)
    }

}


//*delete event controller end



export const eventController = {
    createEventController,
    getAllEventsController,
    getSingleEventController,
    updateEventController,
    eventDeleteController
}