import Cookies from 'js-cookie';

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';

export const tokenUtils = {
    getAccessToken: () => Cookies.get(ACCESS_TOKEN_KEY),

    getRefreshToken: () => Cookies.get(REFRESH_TOKEN_KEY),

    setAccessToken: (token: string) => {
        // Cookie is set by backend for security (httpOnly), 
        // but in case we need client-side handling for development or non-httpOnly setups
        if (!document.cookie.includes(`${ACCESS_TOKEN_KEY}=`)) {
            Cookies.set(ACCESS_TOKEN_KEY, token, { secure: true, sameSite: 'lax' });
        }
    },

    setRefreshToken: (token: string) => {
        if (!document.cookie.includes(`${REFRESH_TOKEN_KEY}=`)) {
            Cookies.set(REFRESH_TOKEN_KEY, token, { secure: true, sameSite: 'lax', expires: 7 });
        }
    },

    removeTokens: () => {
        Cookies.remove(ACCESS_TOKEN_KEY);
        Cookies.remove(REFRESH_TOKEN_KEY);
    },

    decodeToken: (token: string) => {
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(
                window.atob(base64)
                    .split('')
                    .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                    .join('')
            );
            return JSON.parse(jsonPayload);
        } catch (e) {
            return null;
        }
    },

    isTokenExpired: (token: string) => {
        const decoded = tokenUtils.decodeToken(token);
        if (!decoded || !decoded.exp) return true;
        return Date.now() >= decoded.exp * 1000;
    }
};
