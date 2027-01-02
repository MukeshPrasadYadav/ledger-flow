// response.utility.ts
import axios from "axios";
import api from "../../lib/axios";

export interface ErrorResponse {
  status: number;
  message: string;
  details?: Record<string, string>;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
  error: ErrorResponse | null;
  timeStamp: string;
}

export async function post<TRequest, TResponse>(
  url: string,
  body?: TRequest
): Promise<ApiResponse<TResponse>> {
  try {
    const response = await api.post<ApiResponse<TResponse>>(url, body);
    return response.data;
  } catch (err) {
    if (axios.isAxiosError<ApiResponse<TResponse>>(err) && err.response?.data) {
      return err.response.data;
    }

    return {
      success: false,
      message: err instanceof Error ? err.message : "Network error",
      data: null,
      error: {
        status: axios.isAxiosError(err) ? err.response?.status ?? 500 : 500,
        message: "Request failed",
      },
      timeStamp: new Date().toISOString(),
    };
  }
}
