import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types/type";
import { AppError } from "./error.middleware";
import { pool } from "../config/db";

const auth = (...roles : Role[]) =>{

    return async(req: Request, res: Response, next: NextFunction) =>{
        try {

         


            next()
            
        } catch (error) {
            next(error);
        }

    }

}

export default auth;