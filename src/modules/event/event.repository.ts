import { pool } from "../../config/db";
import type { createEventInsertType, createEventType } from "./event.interface";

//* create event start
const createEventIntoDB = async(payload : createEventInsertType ) =>{

    const {title, description, category, date,location,total_seats,available_seats,price,organizer_id} = payload;

    const result = await pool.query(`

        INSERT INTO events(title, description, category, date,location,total_seats,available_seats,price,organizer_id) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *

        `,[title, description, category, date,location,total_seats,available_seats,price,organizer_id]);

        return result.rows[0];

}

//* create event end

//?get all events start
const getAllEventsIntoDB = async(search? : string) =>{
    if(search){
        const result = await pool.query(`
            SELECT * FROM events
            WHERE title  ILIKE $1
            OR description ILIKE $1
            ORDER BY created_at DESC
            `,[`%${search}%`]);

            return result.rows;
    }

    const result = await pool.query(`
        SELECT * FROM events
        ORDER BY created_at DESC
        `);
        return result.rows;
}
//?get all events end

//! get single event start
const getSingleEventIntoDB = async(id: number) =>{

    const result = await pool.query(`
       SELECT
            events.id,
            events.title,
            events.description,
            events.category,
            events.date,
            events.location,
            events.total_seats,
            events.available_seats,
            events.price,
            events.organizer_id,
            json_build_object(
                'id', users.id,
                'name', users.name,
                'email', users.email
            ) AS organizer,
            events.created_at,
            events.updated_at
        FROM events
        JOIN users
        ON events.organizer_id = users.id
        WHERE events.id = $1
        `,[id]);

        return result.rows[0];
}
//! get single event end


//todo get confirmed book tickets count start
const getConfirmTicketsIntoDB = async(eventId: number) =>{
    const result = await pool.query(`
        SELECT COALESCE(SUM(tickets_booked),0) AS sold
        FROM bookings
        WHERE event_id = $1
        AND status = 'confirmed'  
        `,[eventId]);
    return Number(result.rows[0].sold);

}
//todo get confirmed book tickets count end


//? update event start

const updateEventIntoDB = async(payload: createEventType, organizer_id : number, eventId: number, available_seats: number | undefined) =>{

    const {title, description, category, date, location, total_seats, price} = payload;

    const result = await pool.query(`

        UPDATE events
        SET

        title = COALESCE ($1, title),
        description = COALESCE ($2 , description),
        category = COALESCE ($3, category),
        date = COALESCE ($4, date),
        location = COALESCE ($5, location),
        total_seats = COALESCE ($6, total_seats),
        available_seats = COALESCE ($7, available_seats),
        price = COALESCE ($8, price),
        organizer_id = $9

        WHERE id=$10 RETURNING *

        `,[title ?? null, description ?? null, category ?? null, date ?? null, location ?? null, total_seats ?? null,available_seats, price ?? null,organizer_id, eventId]);

        return result.rows[0];

}

//? update event end



//* check confirm bookings events start
const checkConfirmBookingIntoDB = async(eventId : number)=>{
    const result = await pool.query(`
        SELECT id
        FROM bookings
        WHERE event_id =$1
        AND status = 'confirmed'
        LIMIT 1
        
        `,[eventId]);
        return result.rows[0];

}
//* check confirm bookings events end

//*delete event start
const eventDeleteIntoDB = async(eventId : number) =>{

    const result = await pool.query(`
            DELETE FROM events WHERE id=$1
        `,[eventId]);

    return result;

}
//*delete event end



export const eventRepository = {
    createEventIntoDB,
    getAllEventsIntoDB,
    getSingleEventIntoDB,
    updateEventIntoDB,
    eventDeleteIntoDB,
    checkConfirmBookingIntoDB,
    getConfirmTicketsIntoDB
}