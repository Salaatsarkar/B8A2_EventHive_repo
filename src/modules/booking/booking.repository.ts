import { pool } from "../../config/db";
import type { ticketType } from "./booking.interface";

const bookEventTicketsRepository = async(payload: ticketType,attendee_id: number,total_price: number) =>{

    const {event_id,tickets_booked} = payload;

    const bookTicket = await pool.query(`
            INSERT INTO bookings(event_id,attendee_id,tickets_booked,total_price) VALUES($1,$2,$3,$4) RETURNING *
        `,[event_id,attendee_id,tickets_booked,total_price]);

    return bookTicket.rows[0];


}

export const bookingRepository = {
    bookEventTicketsRepository
}