import * as jose from 'jose';

const secret_key_shift = import.meta.env.VITE_SECRET_KEY_SHIFT;

export async function generateToken(claims) {
    const secret_encode = new TextEncoder().encode(secret_key_shift);
    return await new jose.SignJWT(claims).setProtectedHeader({ alg: 'HS256', typ: 'JWT' }).sign(secret_encode);
}

export function decodeToken(token) {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload;
    } catch (error) {
        console.error('Error decoding token:', error);
        return null;
    }
}

export function isTokenExpired(token) {
    const decoded = decodeToken(token);
    if (!decoded || !decoded.exp) return true;

    const currentTime = Date.now() / 1000;
    return decoded.exp < currentTime;
}
