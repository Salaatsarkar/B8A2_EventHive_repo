import { pool } from "../../config/db";
import type { signUpUserType } from "./auth.interface";
import bcrypt from "bcryptjs";

const signUpUserIntoDB = async(payload: signUpUserType)=>{

     const {name,email,password,role} = payload;
     
    const hashedPassword = await bcrypt.hash(password,10);

    const result = await pool.query(`
        INSERT INTO users (name,email,password,role) VALUES($1,$2,$3,COALESCE($4,'attendee')) RETURNING *
        
        `,[name,email,hashedPassword,role]);

        delete result.rows[0].password;

        return result;


}

export const authRepository = {
    signUpUserIntoDB
}