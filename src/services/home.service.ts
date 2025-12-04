import { httpRequest } from "../interceptors/http-request.interceptor";

export const GetTotalPatients = () =>
  httpRequest("/reports/summary", "GET");

export const GetTotalTodayAppointments = (date: string) =>
  httpRequest("/appointment/getTodayTotalAppoinment", "POST", { date });

export const GetTotalRevenue = () =>
  httpRequest("/revenue/totalRevenue", "GET");
