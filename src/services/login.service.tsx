import { httpRequest } from "../interceptors/http-request.interceptor";
import { ILoginForm } from "../interfaces/login.interface";

export const LoginUser = (payload: ILoginForm) =>
  httpRequest("/login", "POST", payload);
