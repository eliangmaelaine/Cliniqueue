import { httpRequest } from "../interceptors/http-request.interceptor";

export const ScheduleAppointment = (payload: any) =>
  httpRequest("/appointment/create", "POST", payload);

export const GetAllAppointments = () =>
  httpRequest("/appointment/all", "GET");

export const DeleteAppointment = (id: string) =>
  httpRequest("/appointment/delete", "DELETE", { id });

export const UpdateAppointment = (body: any) =>
  httpRequest("/appointment/update", "PUT", { data: body });
