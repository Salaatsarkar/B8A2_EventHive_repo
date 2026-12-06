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

    // Find the event by event_id. If not found, return 404 Not Found
    const previousEventData = await eventRepository.getSingleEventIntoDB(event_id);

    if(!previousEventData){
             throw new AppError(404,[{
            field: "Event id",
            message: "No matching event exists for the given ID."

        }],"event not found")
    }
      // If the event's organizer_id equals req.user.id, return 403 Forbidden (organizers cannot book their own events).

    if(attendee_id === previousEventData.organizer_id){
        throw new AppError(403,[{
            field: "organizer id",
            message: "unauthorized access"

        }],"organizers cannot book their own events")

    }

    //If the event date has already passed, return 400 Bad Request.
    if(new Date(previousEventData.date) < new Date()){
        throw new AppError(400,[{
            field: "date",
            message: "Ticket booking is unavailable for past events."

        }],"validation failure")
    }

    //Check if available_seats >= tickets_booked. If insufficient, return 400 Bad Request (Sold Out / Insufficient seats).
    if(previousEventData.available_seats <= ticketsBooked){
        throw new AppError(400,[{
            field: "Ticket booked",
            message: "Sold Out / Insufficient seats"

        }],"validation failure")
    }

    //Calculate total_price = event.price * tickets_booked.
    const total_price = previousEventData.price * ticketsBooked;
   

    const bookTicket = await bookingRepository.bookEventTicketsRepository(payload,attendee_id,total_price);
    return bookTicket;



}

export const bookingService = {
    bookEventTicketsService
}