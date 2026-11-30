import type { NextFunction, Request, Response } from "express";
import type { ErrorDetails } from "../types/type";

export class AppError extends Error{
    statusCode : number;
    errors : ErrorDetails[]

    constructor(statusCode : number,errors : ErrorDetails[], message : string){
        super(message);
        this.statusCode = statusCode;
        this.errors = errors;
        this.name = "AppError"

    }
}

const globalErrorHandler = (err: AppError, req: Request, res: Response,next: NextFunction) =>{

    const statusCode = err instanceof AppError ? err.statusCode : 500;

    const message = err.message || "Validation Error";
    const errors = err instanceof AppError ? err.errors : [];

    res.status(statusCode).json({
        success: false,
        message,
        errors
        
    });

}

export default globalErrorHandler;