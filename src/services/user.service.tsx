import { httpRequest } from "../interceptors/http-request.interceptor";

export const UserSignup = (body: any) =>
  httpRequest("/user/register", "POST", body);

export const GetInternalUserData = (payload: any) =>
  httpRequest("/user/user-data", "POST", payload);

export const UpdateInternalUserData = (payload: any) =>
  httpRequest("/user/update-user", "PUT", payload);

export const RequestInternalAccess = (body: any) =>
  httpRequest("/user/request", "POST", body);

export const CompleteRegistration = (body: any) =>
  httpRequest("/user/register", "POST", body);
