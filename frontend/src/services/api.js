
import axios from "axios";

// ======================================================
// MAIN API INSTANCE
// ======================================================

const api = axios.create({
    baseURL: "https://sha-s-production.up.railway.app/api/",
});

// ======================================================
// TOKEN REFRESH QUEUE
// ======================================================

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

// ======================================================
// REQUEST INTERCEPTOR
// Attach access token to API requests
// ======================================================

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("owner_access");

        if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// ======================================================
// RESPONSE INTERCEPTOR
// Automatically refresh expired access tokens
// ======================================================

api.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        // Safely handle errors without request configuration
        if (!originalRequest) {
            return Promise.reject(error);
        }

        const isLoginRequest =
            originalRequest.url?.includes("owner/login/");

        const isRefreshRequest =
            originalRequest.url?.includes("owner/refresh/");

        // Do not refresh tokens for login or refresh requests
        if (
            error.response?.status !== 401 ||
            originalRequest._retry ||
            isLoginRequest ||
            isRefreshRequest
        ) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        // If refresh is already in progress, queue this request
        if (isRefreshing) {
            return new Promise((resolve, reject) => {
                failedQueue.push({ resolve, reject });
            }).then((token) => {
                originalRequest.headers =
                    originalRequest.headers || {};

                originalRequest.headers.Authorization =
                    `Bearer ${token}`;

                return api(originalRequest);
            });
        }

        isRefreshing = true;

        try {
            const refreshToken = localStorage.getItem("owner_refresh");

            if (!refreshToken) {
                throw new Error("Refresh token not found");
            }

            // Request a new access token
            const response = await axios.post(
                "https://sha-s-production.up.railway.app/api/owner/refresh/",
                {
                    refresh: refreshToken,
                }
            );

            const newAccessToken = response.data.access;

            // Save new access token
            localStorage.setItem("owner_access", newAccessToken);

            // If refresh token rotation is enabled, save new refresh token
            if (response.data.refresh) {
                localStorage.setItem(
                    "owner_refresh",
                    response.data.refresh
                );
            }

            // Update default authorization header
            api.defaults.headers.common.Authorization =
                `Bearer ${newAccessToken}`;

            // Resolve waiting requests
            processQueue(null, newAccessToken);

            // Retry original request
            originalRequest.headers =
                originalRequest.headers || {};

            originalRequest.headers.Authorization =
                `Bearer ${newAccessToken}`;

            return api(originalRequest);

        } catch (refreshError) {
            // Reject queued requests
            processQueue(refreshError, null);

            // Clear expired authentication
            localStorage.removeItem("owner_access");
            localStorage.removeItem("owner_refresh");

            delete api.defaults.headers.common.Authorization;

            // Redirect to homepage
            window.location.href = "/";

            return Promise.reject(refreshError);

        } finally {
            isRefreshing = false;
        }
    }
);

export default api;
