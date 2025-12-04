import { httpRequest } from "../interceptors/http-request.interceptor";

export const SubmitPayment = (data: any) =>
  httpRequest("/payment/", "POST", { data });
