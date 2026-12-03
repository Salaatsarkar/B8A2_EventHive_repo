import { AppError } from "../../middleware/error.middleware";
import type { createEventType } from "./event.interface";
import { eventRepository } from "./event.repository";

//* create event service start
const createEventService = async(payload : createEventType, organizer_id : number) =>{

    const {title,description,category,date,location,total_seats,price} = payload;

    //title validation
    if(typeof title !== "string" || !title.trim()){
        throw new AppError(400,[{
            field: "title",
            message: "title is required"
        }],"validation failure")
    }

    //description validation

       if(typeof description !== "string" || !description.trim()){
        throw new AppError(400,[{
            field: "description",
            message: "description is required"
        }],"validation failure")
    }

    //category validation 

     if(typeof category !== "string" || !category.trim()){
        throw new AppError(400,[{
            field: "category",
            message: "category is required"
        }],"validation failure")
    }

    //date validation

    if(typeof date !== "string" || !date.trim() || isNaN(new Date(date).getTime())){
        throw new AppError(400,[{
            field: "date",
            message: "date is required"
        }],"validation failure")
    }


    //location validation

     if(typeof location !== "string" || !location.trim()){
        throw new AppError(400,[{
            field: "location",
            message: "location is required"
        }],"validation failure")
    }

    //total_seats validation
    if(typeof total_seats !== "number" || !Number.isInteger(total_seats) || total_seats <=0){
        throw new AppError(400,[{
            field: "total_seats",
            message: "total_seats must be a positive integer"
        }],"validation failure")
    }

    //price validation

    if(typeof price !== "number" || !Number.isFinite(price) || price<=0){
         throw new AppError(400,[{
            field: "price",
            message: "Price must be a valid non-negative number"
        }],"validation failure")
        
    }

    const available_seats = total_seats;


    const result = await eventRepository.createEventIntoDB({
        ...payload,
        available_seats,
        organizer_id
    });
    return result;

}
//* create event service end 

//! get all events service start
const getAllEventsService = async(search?: string) =>{
    const eventsData = await eventRepository.getAllEventsIntoDB(search);

    return eventsData;
}
// !get all events service end

//? get Single event service start
const getSingleEventService = async(id: number)=>{
    const eventData = await eventRepository.getSingleEventIntoDB(id);

    if(!eventData){
        throw new AppError(404,[{
            field: "id",
            message: "No matching event exists for the given ID."
        }],"event not found")
    }
    return eventData;
}
//? get Single event service end


export const eventService = {
    createEventService,
    getAllEventsService,
    getSingleEventService
}