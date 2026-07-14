import axios from "axios";
import type { AxiosRequestConfig } from "axios";

const instance = axios.create({
	baseURL: "http://localhost:8000",
	timeout: 10_000,
	headers: { "Content-Type": "application/json" },
});

// Normalize error messages from backend
instance.interceptors.response.use(undefined, (error) => {
	const message =
		error.response?.data?.detail ?? error.message ?? "Request failed";
	return Promise.reject(new Error(message));
});

// Typed wrappers that unwrap AxiosResponse.data
export const http = {
	async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
		const res = await instance.get<T>(url, config);
		return res.data;
	},
	async post<T>(
		url: string,
		data?: unknown,
		config?: AxiosRequestConfig,
	): Promise<T> {
		const res = await instance.post<T>(url, data, config);
		return res.data;
	},
};
