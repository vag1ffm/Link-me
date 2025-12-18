import axios, {
    AxiosResponse,
    AxiosError,
    InternalAxiosRequestConfig,
} from "axios";

// Расширяем тип для поддержки _retry флага
interface ExtendedInternalAxiosRequestConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
}

// Основной API клиент
export const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080",
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
    },
    withCredentials: true, // Автоматически отправляет куки
});

// Интерцепторы для основного клиента
axiosInstance.interceptors.request.use(
    async (config: ExtendedInternalAxiosRequestConfig) => {
        // Куки отправляются автоматически через withCredentials: true
        return config;
    },
    (error: AxiosError) => Promise.reject(error)
);

const handleUnauthorized = () => {
    if (typeof window !== 'undefined') {
        window.location.href = '/login';
    }
}

// Response интерцептор для основного клиента
axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as ExtendedInternalAxiosRequestConfig | undefined;

        if (error.response?.status === 504) {
            console.warn("504 Gateway Timeout – redirecting to error page");
            if (typeof window !== 'undefined') {
                // window.location.href = "/server-unavailable";
            }
            return Promise.reject(error);
        }

        if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
            // Не рефрешим токен для login, refresh, register
            const skipRefresh =
                originalRequest.url?.includes('/auth/login') ||
                originalRequest.url?.includes('/auth/refresh') ||
                originalRequest.url?.includes('/auth/register');

            if (!skipRefresh) {
                originalRequest._retry = true;
                try {
                    await httpClient.refreshToken();
                    return axiosInstance(originalRequest);
                } catch (refreshError) {
                    console.error('Failed to refresh token:', refreshError);
                    handleUnauthorized();
                    return Promise.reject(refreshError);
                }
            }
        }

        if ((error.response?.data as { error?: string })?.error === 'Expired refresh token' ||
            (error.response?.data as { error?: string })?.error === 'Invalid refresh token') {
            console.warn('Refresh token expired. Redirecting to login...');
            handleUnauthorized();
        }

        return Promise.reject(error);
    }
);

class HttpClient {
    isRefreshing = false;
    refreshingPromise: Promise<unknown> | null = null;

    async refreshToken() {
        if (this.isRefreshing && this.refreshingPromise) {
            return this.refreshingPromise;
        }

        this.isRefreshing = true;
        this.refreshingPromise = new Promise(async (resolve, reject) => {
            try {
                // Куки отправляются автоматически через withCredentials
                await axiosInstance.post('/api/v1/auth/refresh');
                resolve(true);
            } catch (error) {
                console.error('Error refreshing token:', error);
                handleUnauthorized();
                reject(error);
            } finally {
                this.isRefreshing = false;
                this.refreshingPromise = null;
            }
        });
        return this.refreshingPromise;
    }

    handleError(err: unknown) {
        console.log(err)
    }

    post<T = unknown>(parameters: { url: string; payload: unknown }): Promise<AxiosResponse<T>> {
        const { url, payload } = parameters;
        return axiosInstance.post<T>(url, payload);
    }

    generalPost<T = unknown>(parameters: { url: string; payload: unknown }): Promise<AxiosResponse<T>> {
        return this.post<T>(parameters);
    }

    securePost<T = unknown>(parameters: { url: string; payload: unknown, recaptchaToken: string }): Promise<AxiosResponse<T>> {
        return axiosInstance.post<T>(parameters.url, parameters.payload, {
            headers: {
                "X-Recaptcha-Token": parameters.recaptchaToken,
                "Content-Type": "application/json"
            }
        });
    }

    generalGet<T = unknown>(parameters: {
        url: string;
        params?: Record<string, unknown>;
        paramsSerializer?: (params: Record<string, any>) => string;
    }): Promise<AxiosResponse<T>> {
        const { url, params, paramsSerializer } = parameters;
        return axiosInstance.get<T>(url, { params, paramsSerializer });
    }

    publicGet<T = unknown>(parameters: { url: string }): Promise<AxiosResponse<T>> {
        const { url } = parameters;
        return axios.get<T>(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"}${url}`, { withCredentials: true });
    }

    generalPut<T = unknown>(parameters: { url: string; payload: unknown }): Promise<AxiosResponse<T>> {
        const { url, payload } = parameters;
        return axiosInstance.put<T>(url, payload);
    }

    generalDelete<T = unknown>(parameters: {
        url: string;
        params?: Record<string, unknown>;
    }): Promise<AxiosResponse<T>> {
        const { url, params } = parameters;
        return axiosInstance.delete<T>(url, { params });
    }

    generalPatch<T = unknown>(parameters: { url: string; payload: unknown }): Promise<AxiosResponse<T>> {
        const { url, payload } = parameters;
        return axiosInstance.patch<T>(url, payload);
    }

  

    uploadFile<T = unknown>(parameters: { url: string; formData: FormData }): Promise<AxiosResponse<T>> {
        const { url, formData } = parameters;
        return axiosInstance.post<T>(url, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    }
}

const httpClient = new HttpClient();

export default httpClient;
