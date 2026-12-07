import { AppError } from "../../middleware/error.middleware";
import { eventRepository } from "../event/event.repository";
import type { ticketType } from "./booking.interface";
import { bookingRepository } from "./booking.repository";

const bookEventTicketsService = async(payload: ticketType, attendee_id: number) =>{

    const {event_id,tickets_booked} = payload;

    const ticketsBooked = Number(tickets_booked);

    if(!Number.isInteger(ticketsBooked) ||  ticketsBooked <=0){
            throw new AppError(400,[{
            field: "tickets_booked",
            message: "Invalid ticket quantity. Please enter a positive whole number."

        }],"validation failure")
    }

    const previousEventData = await eventRepository.getSingleEventIntoDB(event_id);

    if(!previousEventData){
             throw new AppError(404,[{
            field: "Event id",
            message: "No matching event exists for the given ID."

        }],"event not found")
    }
      
    if(attendee_id === previousEventData.organizer_id){
        throw new AppError(403,[{
            field: "organizer id",
            message: "unauthorized access"

        }],"organizers cannot book their own events")

    }

    if(new Date(previousEventData.date) < new Date()){
        throw new AppError(400,[{
            field: "date",
            message: "Ticket booking is unavailable for past events."

        }],"validation failure")
    }

    if(previousEventData.available_seats < ticketsBooked){
        throw new AppError(400,[{
            field: "Ticket booked",
            message: "Sold Out / Insufficient seats"

        }],"validation failure")
    }

    const total_price = previousEventData.price * ticketsBooked;

    const bookTicket = await bookingRepository.bookEventTicketsIntoDB(payload,attendee_id,total_price);
    return bookTicket;

}

//! get event book controller start

const getBookEventTicketService = async(attendeeId : number) =>{
     const result = await bookingRepository.getBookEventTicketsIntoDB(attendeeId);
    return result;

}
//! get event book controller end

//? cancel book event service start
const cancelBookEventTicketService = async(bookingId:number,attendee_id:number)=>{

    const singleTicketData = await bookingRepository.getSingleBookTicketIntoDB(bookingId);

    //check if booking exist or not
    if(!singleTicketData){
             throw new AppError(404,[{
            field: "Booking id",
            message: "No matching book ticket exist for the given ID."

        }],"booking not found")
    }

    //check attendee id valid or not
    if(Number(singleTicketData.attendee_id) !== Number(attendee_id)){
         throw new AppError(403,[{
            field: "attendee id",
            message: "unauthorized access"

        }],"booking belongs to another user")

    }
    //check status already cancelled
    if(singleTicketData.status === "cancelled"){
         throw new AppError(409,[{
            field: "status",
            message: "the booking status is already cancelled"

        }],"already cancelled")

    }
    //check event date passed or not
    if(new Date(singleTicketData.date) <= new Date()){
         throw new AppError(400,[{
            field: "date",
            message: "Ticket cancelled is unavailable for past events."

        }],"event already passed")
    }


    const cancelTicket = await bookingRepository.cancelBookEventTicketsIntoDB(bookingId,singleTicketData.tickets_booked,singleTicketData.event_id);

    return cancelTicket;

}
//? cancel book event service end

export const bookingService = {
    bookEventTicketsService,
    getBookEventTicketService,
    cancelBookEventTicketService
}