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

//?get all event start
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
//?get all event end

//! get single event start
const getSingleEventIntoDB = async() =>{

}


//! get single event end



export const eventRepository = {
    createEventIntoDB,
    getAllEventsIntoDB,
    getSingleEventIntoDB
}