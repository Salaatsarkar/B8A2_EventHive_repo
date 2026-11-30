import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types/type";
import { AppError } from "./error.middleware";
import { pool } from "../config/db";

const auth = (...roles : Role[]) =>{

    return async(req: Request, res: Response, next: NextFunction) =>{
        try {

         //! Validate signup start

            const {name,email,password,role} = req.body;
            //* required filled error start
            if(!name || !email || !password){
                return next(
                    new AppError(400,[{
                         field: "name, email, password",
                        message: "Name, email and password are required"

                    }],"validation failure")
                )

            }
             //* required filled error end

             //! email format error start

             const formattedEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

             if(!formattedEmail.test(email)){

                return next(
                    new AppError(400,[{
                        field : "email",
                        message :"Please provide a valid email address"
                    }],"validation failure")
                )

             }

             //! email format error end

                //todo password error start
             if (password.length < 8) {
                 return next(
                     new AppError(
                         400,
                        [{
                             field: "password",
                            message: "Password must be at least 8 characters long"
                        }],
                         "validation failure"
                                   )
                    );
                    }
//todo password error end

            //? role Error start
          if (role && !["attendee", "organizer"].includes(role)) {
      return next(
        new AppError(400, [{
            field: "role",
            message: "Please select a valid role (attendee or organizer)"
        }], "Invalid role selection")
         );
        }
         //? role Error end

        //? Duplicate Email Error start
        const user = await pool.query(`
            SELECT * FROM users WHERE email = $1
            
            `,[email])

        //console.log("user",user.rows[0])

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
         //? Duplicate Email Error end



        //! Validate signup end



            next()
            
        } catch (error) {
            next(error)
            
        }

    }

}

export default auth;