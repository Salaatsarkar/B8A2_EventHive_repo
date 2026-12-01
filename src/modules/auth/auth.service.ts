
import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import { AppError } from "../../middleware/error.middleware";
import type { logInUserType, signUpUserType } from "./auth.interface";
import { authRepository } from "./auth.repository";
import jwt, { type Secret, type SignOptions } from "jsonwebtoken";
import { config } from "../../config/env";

const signUpUserService = async(payload : signUpUserType )=>{

    //! Validate signup start

            const {name,email,password,role} = payload;

            //* required filled error start
            if(!name || !email || !password){
               
                  throw  new AppError(400,[{
                         field: "name, email, password",
                        message: "Name, email and password are required"

                    }],"validation failure")
                

            }
             //* required filled error end

             //! email format error start

             const formattedEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

             if(!formattedEmail.test(email)){

                
                   throw new AppError(400,[{
                        field : "email",
                        message :"Please provide a valid email address"
                    }],"validation failure")
                

             }

             //! email format error end

                //todo password error start
             if (password.length < 8) {
                 
                    throw new AppError(
                         400,
                        [{
                             field: "password",
                            message: "Password must be at least 8 characters long"
                        }],
                         "validation failure"
                                   )
                    
                    }
                //todo password error end

            //? role Error start
          if (role && !["attendee", "organizer"].includes(role)) {
      
       throw new AppError(400, [{
            field: "role",
            message: "Please select a valid role (attendee or organizer)"
        }], "Invalid role selection")
         ;
        }
         //? role Error end


        //? Duplicate Email Error start
       const duplicateEmail = await authRepository.duplicateEmail(email);

        //console.log("user",user.rows[0])

        if(duplicateEmail){
             throw new AppError(
                    409,
                    [{
                        field: "email",
                        message: "email already registered"
                    }],
                    "Duplicate email"
                )
            ;
        }
         //? Duplicate Email Error end



        //! Validate signup end


         const hashedPassword = await bcrypt.hash(password,10);

         const result = await authRepository.signUpUserIntoDB({
            ...payload,
            password : hashedPassword
         });

        delete result.rows[0].password;


    return result;

}



const logInUserService = async(payload : logInUserType) =>{

    const user = await authRepository.logInUserIntoDB(payload);
    const {password} = payload;


     if(user.rowCount === 0){
        throw new AppError(401,[{
            field: "email",
            message: "invalid email"
        }], "invalid email or password")

    }

    const matchPassword = await bcrypt.compare(password, user.rows[0].password);

    if(!matchPassword){
         throw new AppError(401,[{
            field: "password",
            message: "invalid password"
        }], "invalid email or password")

    }

    delete user.rows[0].password;

    //? Access Token Generate

    const userBody = user.rows[0];

    const jwtPayload = {
        id : userBody.id,
        role: userBody.role
    }

    const jwtOptions: SignOptions = {
    expiresIn: config.jwt_expires_in
};

const accessToken = jwt.sign(
    jwtPayload,
    config.jwt_secret as Secret,
    jwtOptions
);

 return {accessToken, user: user.rows[0]}



}

export const authService = {
    signUpUserService,
    logInUserService
}