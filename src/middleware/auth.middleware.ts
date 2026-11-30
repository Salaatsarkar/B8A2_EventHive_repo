import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types/type";
import { AppError } from "./error.middleware";
import { pool } from "../config/db";

const auth = (...roles : Role[]) =>{

    return async(req: Request, res: Response, next: NextFunction) =>{
        try {

         //! Validate signup start

            const {name,email,password,role} = req.body;

          if (role && !["attendee", "organizer"].includes(role)) {
      return next(
        new AppError(400, [{
            field: "role",
            message: "Please select a valid role (attendee or organizer)"
        }], "Invalid role selection")
         );
        }

        const user = await pool.query(`
            SELECT * FROM users WHERE email = $1
            
            `,[email])

        console.log("user",user.rows[0])

        if(user.rows[0]){
            return next(
                new AppError(
                    409,
                    [{
                        field: "email",
                        message: "email already registered"
                    }],
                    "Duplicate email"
                )
            );
        }

        //! Validate signup end



            next()
            
        } catch (error) {
            next(error)
            
        }

    }

}

export default auth;