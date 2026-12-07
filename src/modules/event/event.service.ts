import { AppError } from "../../middleware/error.middleware";
import type { createEventType } from "./event.interface";
import { eventRepository } from "./event.repository";

//* create event service start
const createEventService = async(payload : createEventType, organizer_id : number) =>{

    const {title,description,category,date,location,total_seats,price} = payload;

    //? trim all string fields
    for (const key of ["title", "description", "category", "location"] as const) {
        if (typeof payload[key] === "string") {
            payload[key] = payload[key].trim();
        }
    }

    //title validation
   if(typeof title !== "string" || title.trim() === "" || !/^(?=(?:.*[a-zA-Z]){3})[a-zA-Z0-9\s.,!?'-]+$/.test(title)  || title.length < 3 || title.length >100){
        throw new AppError(400,[{
            field: "title",
            message: "title is required"
        }],"validation failure")
    }

    //description validation

       if(typeof description !== "string" || description.trim() === "" || !/^(?=(?:.*[a-zA-Z]){10})[a-zA-Z0-9\s.,!?'-]+$/.test(description) || description.length < 10 || description.length >1000){
        throw new AppError(400,[{
            field: "description",
            message: "description is required"
        }],"validation failure")
    }

    //category validation 

     if(typeof category !== "string" || category.trim() === "" || !/^(?=(?:.*[a-zA-Z]){3})[a-zA-Z0-9\s.,!?'-]+$/.test(category) || category.length < 3 || category.length >100){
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

     if(typeof location !== "string" || location.trim() === "" || !/^(?=(?:.*[a-zA-Z]){3})[a-zA-Z0-9\s.,!?'-]+$/.test(location)){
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

//! update event service start

const updateEventService = async(payload: createEventType, organizer_id : number, eventId: number) =>{

    const {title, description, category, date, location, total_seats, price} = payload;

    //? trim all string fields
    for (const key of ["title", "description", "category", "location"] as const) {
        if (typeof payload[key] === "string") {
            payload[key] = payload[key].trim();
        }
    }

    const previousEventData = await eventRepository.getSingleEventIntoDB(eventId);
    
    if(!previousEventData){
        throw new AppError(404,[{
            field: "Event id",
            message: "No matching event exists for the given ID."

        }],"event not found")
    }
  

    if(organizer_id !== previousEventData.organizer_id){
        throw new AppError(403,[{
            field: "organizer id",
            message: "unauthorized access"

        }],"not the owner")

    }


    //* update different data compare with previous data start
    const isChanged = (title !== undefined && title !== previousEventData.title) ||
                    (description !== undefined && description !== previousEventData.description) ||
                    (category !== undefined && category !== previousEventData.category) ||
                    (date !== undefined && new Date(date).getTime() !== new Date(previousEventData.date).getTime()) ||
                    (location !== undefined && location !== previousEventData.location) ||
                    (total_seats !== undefined && total_seats !== previousEventData.total_seats) ||
                    (price !== undefined && Number(price) !== Number(previousEventData.price));


    if(!isChanged){

         throw new AppError(400,[{
            field: "Event",
            message: "at least one field is required"

        }]," validation failure")
        
    }
    //* update different data compare with previous data end

    //? update title validation
    if(title !== undefined){
        if(typeof title !== "string" || title.trim() === "" || !/^(?=(?:.*[a-zA-Z]){3})[a-zA-Z0-9\s.,!?'-]+$/.test(title) || title.length < 3 || title.length > 100){

         throw new AppError(400,[{
            field: "title",
            message: "Invalid title. Title must be between 3 and 100 characters."
        }],"validation failure")

        }
    }

    //? update description validation
     if(description !== undefined){
        if(typeof description !== "string" || description.trim() === "" || !/^(?=(?:.*[a-zA-Z]){10})[a-zA-Z0-9\s.,!?'-]+$/.test(description) || description.length < 10 || description.length >1000){

         throw new AppError(400,[{
            field: "description",
            message: "Invalid description.Description must be between 10 and 100 characters."
        }],"validation failure")

        }
    }

    //? update category validation
     if(category !== undefined){
        if(typeof category !== "string" || category.trim() === "" || !/^(?=(?:.*[a-zA-Z]){3})[a-zA-Z0-9\s.,!?'-]+$/.test(category) || category.length < 3 || category.length >100){

         throw new AppError(400,[{
            field: "category",
            message: "Invalid category"
        }],"validation failure")

        }
    }

    //? update date validation
    if(date !== undefined){
        if(typeof date !== "string" || date.trim()=== "" || isNaN(new Date(date).getTime())){
             throw new AppError(400,[{
            field: "date",
            message: "Invalid date"
        }],"validation failure")

        }
    }

    //?update location validation
    if(location !== undefined){
         if(typeof location !== "string" || location.trim() === "" || !/^(?=(?:.*[a-zA-Z]){3})[a-zA-Z0-9\s.,!?'-]+$/.test(location)){
        throw new AppError(400,[{
            field: "location",
            message: "Invalid location"
        }],"validation failure")
    }
    }

    //?update total_seats validation
    if(total_seats !== undefined){
        if(typeof total_seats !== "number" || !Number.isInteger(total_seats) || total_seats <=0){
        throw new AppError(400,[{
            field: "total_seats",
            message: "total_seats must be a positive integer"
        }],"validation failure")
    } 
    }

    //?update price validation
    if(price !== undefined){   
    if(typeof price !== "number" || !Number.isFinite(price) || price<=0){
         throw new AppError(400,[{
            field: "price",
            message: "Price must be a valid non-negative number"
        }],"validation failure")
        
    }
    }

  
    let available_seats : number | undefined;

    if(total_seats !== undefined){
        const sold = await eventRepository.getConfirmTicketsIntoDB(eventId);

         available_seats = total_seats - sold;

        if(available_seats < 0){

        throw new AppError(400,[{
            field: "available_seats",
            message: "available_seats must be a positive integer"
        }],"validation failure")
        }

    }

    const updateEvent = await eventRepository.updateEventIntoDB(payload,organizer_id,eventId, available_seats);

    return updateEvent;

}

//! update event service end

//*delete event service start
const eventDeleteService = async(eventId : number, organizer_id: number) =>{

    const previousEventData = await eventRepository.getSingleEventIntoDB(eventId);
    if(!previousEventData){
        throw new AppError(404,[{
            field: "Event id",
            message: "No matching event exists for the given ID."

        }],"event not found")
    }

    if(organizer_id !== previousEventData.organizer_id){
        throw new AppError(403,[{
            field: "organizer id",
            message: "unauthorized access"

        }],"not the owner")

    }

    //check booking status confirm or not
    const confirmBooking = await eventRepository.checkConfirmBookingIntoDB(eventId);
    if(confirmBooking){
        throw new AppError(400,[{
            field: "booking status",
            message: "Event cannot be deleted because it has confirmed bookings."

        }],"event has confirmed bookings")
    }


    const deleteEvent = await eventRepository.eventDeleteIntoDB(eventId);
    return deleteEvent;

}


//*delete event service end


export const eventService = {
    createEventService,
    getAllEventsService,
    getSingleEventService,
    updateEventService,
    eventDeleteService
}


