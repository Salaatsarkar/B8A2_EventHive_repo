import type { NextFunction, Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { authService } from "./auth.service";
import { AppError } from "../../middleware/error.middleware";


const signUpUserController = async(req: Request, res: Response, next: NextFunction) =>{
    try {

        const result = await authService.signUpUserService(req.body) ;
        sendResponse(res,{
            statusCode: 201,
            success: true,
            message: "User registered successfully",
            data: result.rows[0]
        })

        //console.log(result.rows[0])

       

        
    } catch (error) {
        next(error)
    }
}

const logInUserController = async(req: Request, res: Response, next: NextFunction) =>{
    try {

        const result = await authService.logInUserService(req.body)

         sendResponse(res,{
            statusCode: 201,
            success: true,
            message: "Login successful",
            data: result
        })

        
    } catch (error) {
        next(error)
        
    }

}


export const authController = {
    signUpUserController,
    logInUserController
}