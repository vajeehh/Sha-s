
import axios from "axios";

// ======================================================
// API BASE URL
// ======================================================

const API_BASE_URL =
    "https://sha-s-production.up.railway.app/api/";

// ======================================================
// SEPARATE API INSTANCES
// ======================================================

// Owner API
const api = axios.create({
    baseURL: API_BASE_URL,
});

// Customer API
export const customerApi = axios.create({
    baseURL: API_BASE_URL,
});

// ======================================================
// AUTHENTICATION INTERCEPTORS
// ======================================================

const setupAuth = ({
    instance,
    accessKey,
    refreshKey,
    refreshUrl,
    loginUrl,
    redirectOnFailure = false,
}) => {
    let isRefreshing = false;
    let failedQueue = [];

    const processQueue = (error, token = null) => {
        failedQueue.forEach(({ resolve, reject }) => {
            if (error) {
                reject(error);
            } else {
                resolve(token);
            }
        });

        failedQueue = [];
    };

    // REQUEST INTERCEPTOR
    instance.interceptors.request.use(
        (config) => {
            const token = localStorage.getItem(accessKey);

            config.headers = config.headers || {};

            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            } else {
                delete config.headers.Authorization;
            }

            return config;
        },
        (error) => Promise.reject(error)
    );

    // RESPONSE INTERCEPTOR
    instance.interceptors.response.use(
        (response) => response,

        async (error) => {
            const originalRequest = error.config;

            if (!originalRequest) {
                return Promise.reject(error);
            }

            const isLoginRequest =
                originalRequest.url?.includes(loginUrl);

            const isRefreshRequest =
                originalRequest.url?.includes(refreshUrl);

            if (
                error.response?.status !== 401 ||
                originalRequest._retry ||
                isLoginRequest ||
                isRefreshRequest
            ) {
                return Promise.reject(error);
            }

            originalRequest._retry = true;

            // If another request is refreshing the token,
            // wait for that request to finish.
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                }).then((token) => {
                    originalRequest.headers =
                        originalRequest.headers || {};

                    originalRequest.headers.Authorization =
                        `Bearer ${token}`;

                    return instance(originalRequest);
                });
            }

            isRefreshing = true;

            try {
                const refreshToken =
                    localStorage.getItem(refreshKey);

                if (!refreshToken) {
                    throw new Error("Refresh token not found");
                }

                const response = await axios.post(
                    `${API_BASE_URL}${refreshUrl}`,
                    {
                        refresh: refreshToken,
                    }
                );

                const newAccessToken = response.data.access;

                if (!newAccessToken) {
                    throw new Error("New access token not received");
                }

                localStorage.setItem(
                    accessKey,
                    newAccessToken
                );

                if (response.data.refresh) {
                    localStorage.setItem(
                        refreshKey,
                        response.data.refresh
                    );
                }

                processQueue(null, newAccessToken);

                originalRequest.headers =
                    originalRequest.headers || {};

                originalRequest.headers.Authorization =
                    `Bearer ${newAccessToken}`;

                return instance(originalRequest);

            } catch (refreshError) {

                processQueue(refreshError, null);

                localStorage.removeItem(accessKey);
                localStorage.removeItem(refreshKey);

                delete instance.defaults.headers.common.Authorization;

                if (redirectOnFailure) {
                    window.location.href = "/";
                }

                return Promise.reject(refreshError);

            } finally {
                isRefreshing = false;
            }
        }
    );
};

// ======================================================
// OWNER AUTHENTICATION
// ======================================================

setupAuth({
    instance: api,
    accessKey: "owner_access",
    refreshKey: "owner_refresh",
    refreshUrl: "owner/refresh/",
    loginUrl: "owner/login/",
    redirectOnFailure: true,
});

// ======================================================
// CUSTOMER AUTHENTICATION
// ======================================================

setupAuth({
    instance: customerApi,
    accessKey: "customer_access",
    refreshKey: "customer_refresh",
    refreshUrl: "customer/refresh/",
    loginUrl: "customer/login/",
    redirectOnFailure: false,
});

// ======================================================
// EXPORT
// ======================================================

export default api;
