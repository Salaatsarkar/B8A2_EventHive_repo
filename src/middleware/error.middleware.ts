import type { NextFunction, Request, Response } from "express";

class AppError extends Error{
    statusCode : number;

    constructor(statusCode : number, message : string){
        super(message);
        this.statusCode = statusCode

    }
}

const globalErrorHandler = (err: AppError, req: Request, res: Response,next: NextFunction) =>{

    res.status(err.statusCode).json({
        success : false,
        message : err.message || "Internal Server Error"
    })


}

export default globalErrorHandler;