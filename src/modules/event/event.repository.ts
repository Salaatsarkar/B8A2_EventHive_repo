import { pool } from "../../config/db";
import type { createEventInsertType } from "./event.interface";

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



export const eventRepository = {
    createEventIntoDB,
    getAllEventsIntoDB,
    getSingleEventIntoDB
}