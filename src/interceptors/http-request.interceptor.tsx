import { secureStorage } from "../services/securestorage.service";

const API_URL = process.env.REACT_APP_API_URL;
const DEFAULT_HEADERS = {
  "Content-Type": "application/json",
};

function buildRequestConfig(method: string, body?: any) {
  const token = secureStorage.get("token");

  const config: RequestInit = {
    method,
    headers: {
      ...DEFAULT_HEADERS,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  };

  if (body) config.body = JSON.stringify(body);

  return config;
}

async function handleResponse(response: Response) {
  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(errorText || "Unknown error occurred.");
  }

  const json = await response.json().catch(() => null);
  return json;
}

export async function httpRequest(
  endpoint: string,
  method: string,
  body?: any
) {
  const config = buildRequestConfig(method, body);
  const response = await fetch(`${API_URL}${endpoint}`, config);
  return handleResponse(response);
}
