import { post } from "./response.utility"

const root = "/users/user"

export interface SingInReqesut{
    email : string,
    password: string
}

export interface RegisterUserRequest{
      firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export const AuthService ={

    login : async(request: SingInReqesut) => await post<SingInReqesut,void>(`${root}/login`,request),

    registerUser : async(request : RegisterUserRequest) => await post<RegisterUserRequest,void>(`${root}/register`,request)

}