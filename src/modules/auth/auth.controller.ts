import type { NextFunction, Request, Response } from "express";
import globalErrorHandler, { AppError } from "../../middleware/error.middleware";

const signUpUser = async(req: Request, res: Response, next: NextFunction) =>{
    try {

        




        
    } catch (error) {
        next(error)
    }
}

export const authController = {
    signUpUser
}