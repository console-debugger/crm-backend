const API_VERSION = 'api/v1';

export const ROUTES = {
    AUTH: {
        BASE: `${API_VERSION}/auth`,
        REGISTER: 'register',
        LOGIN: 'login',
        GENERATE_OTP: 'generate-otp',
        VERIFY_OTP: 'verify-otp'
    },
    USERS: {
        BASE: `${API_VERSION}/users`,
        PROFILE: 'profile',
        CHANGE_PASSWORD: 'change-password'
    }
}