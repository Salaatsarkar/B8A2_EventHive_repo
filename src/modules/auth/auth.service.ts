
import type { signUpUserType } from "./auth.interface";
import { authRepository } from "./auth.repository";

const signUpUserService = async(payload : signUpUserType )=>{

    const result = await authRepository.signUpUserIntoDB(payload)

    return result;
    
    
   

}

export const authService = {
    signUpUserService
}