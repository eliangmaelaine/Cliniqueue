import { httpRequest } from "../interceptors/http-request.interceptor";

export const SaveInvoice = (data: any) =>
  httpRequest("/invoice/save", "POST", { data });

export const GetInvoice = (id: string) =>
  httpRequest("/invoice/get", "POST", { id });
