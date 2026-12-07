import { pool } from "../../config/db";
import type { ticketType } from "./booking.interface";


const bookEventTicketsIntoDB = async(payload: ticketType,attendee_id: number,total_price: number) =>{

    const {event_id,tickets_booked} = payload;

    //available seat decrement

    await pool.query(`
        UPDATE events
        SET available_seats = available_seats - $1
        WHERE id=$2
        
        `,[tickets_booked,event_id]);

        //insert booking record
    const bookTicket = await pool.query(`
            INSERT INTO bookings(event_id,attendee_id,tickets_booked,total_price) VALUES($1,$2,$3,$4) RETURNING *
        `,[event_id,attendee_id,tickets_booked,total_price]);

    return bookTicket.rows[0];


}

//!get book event repository start
const getBookEventTicketsIntoDB = async(attendeeId: number) =>{

    const result = await pool.query(`
        SELECT
         bookings.id,
         json_build_object(
         'id', events.id,
         'title', events.title,
         'date', events.date,
         'location', events.location
         ) AS event,

        bookings.tickets_booked,
        bookings.total_price,
        bookings.status,
        bookings.created_at
       FROM bookings
       JOIN events
       ON bookings.event_id = events.id
       WHERE bookings.attendee_id = $1
       ORDER BY bookings.created_at DESC
        `,[attendeeId]);
    
    return result.rows;

}
//!get book event repository end


//* get single booking

const getSingleBookTicketIntoDB = async(bookingId : number) =>{

    const result = await pool.query(`
        SELECT
        bookings.id,
        bookings.event_id,
        bookings.attendee_id, 
        bookings.tickets_booked,
        bookings.status,
        events.date
        FROM bookings
        JOIN events
        ON bookings.event_id = events.id
        WHERE bookings.id =$1
        
        `,[bookingId]);
        return result.rows[0];

}


//? cancel book event repository start
const cancelBookEventTicketsIntoDB = async(bookingId: number,tickets_booked: number, event_id:number)=>{


    await pool.query(`
        UPDATE events
        SET available_seats = available_seats + $1
        WHERE id=$2
        
        `,[tickets_booked,event_id]);

    const result = await pool.query(`
        UPDATE bookings
        SET status = 'cancelled'
        WHERE id=$1
        RETURNING *

        `,[bookingId]);

    return result.rows[0];

}
//? cancel book event repository end

export const bookingRepository = {
    bookEventTicketsIntoDB,
    getBookEventTicketsIntoDB,
    cancelBookEventTicketsIntoDB,
    getSingleBookTicketIntoDB
}