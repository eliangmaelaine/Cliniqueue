import { httpRequest } from "../interceptors/http-request.interceptor";

export const GetAllPatientsData = () =>
  httpRequest("/patients/all", "GET");

export const DeletePatient = (id: string) =>
  httpRequest("/patients/delete", "DELETE", { id });
