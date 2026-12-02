import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types/type";
import { AppError } from "./error.middleware";
import { pool } from "../config/db";
import jwt, { type JwtPayload } from 'jsonwebtoken';
import { config } from "../config/env";

const auth = (...roles : Role[]) =>{

    return async(req: Request, res: Response, next: NextFunction) =>{
        try {

            const token = req.headers.authorization;
            //console.log(token);

         //? check token exist or not   
         if(!token){
            throw new AppError(401,[{
                field: "access token",
                message: "missing/invalid token"
            }],"Unauthorized Access")
         }

         //* check bearer token

         const accessToken = token.startsWith("Bearer ")
         ? token.slice(7).trim()
         : token.trim();

         if(!accessToken){
             throw new AppError(401,[{
                field: "access token",
                message: "missing/invalid token"
            }],"Unauthorized Access")
         }

         //? verify token

         const decode = jwt.verify(accessToken as string,config.jwt_secret) as JwtPayload;


           // Check token payload
            if (!decode.id) {
                throw new AppError(401, [{
                    field: "access token",
                    message: "User ID missing from token"
                }], "Invalid token");
            }

         //console.log("Decoded Token:", decode);
         //console.log("User ID:", decode.id);

         const user = await pool.query(`
        SELECT * FROM users WHERE id=$1
        
        `,[decode.id])

        
    if(user.rows.length === 0){ 
        throw new AppError(404,[{
                field: "user",
                message: "User Not Found"
            }],"Resource not found")
    }

     

    if(roles.length && !roles.includes(user.rows[0].role)){
     throw new AppError(403,[{
                field: "role",
                message: "caller is not an organizer"
            }],"Access denied")

    }

    req.user = decode;

    //console.log(req.user);

     next()
            
        } catch (error) {
            next(error);
        }

    }

}

export default auth;