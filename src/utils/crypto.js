import CryptoJS from 'crypto-js';

const SECRET_KEY = import.meta.env.VITE_SECRET_KEY;

export const setParkingMaster = (code, uuid) => {
    const parkCodeEncryp = CryptoJS.AES.encrypt(code, SECRET_KEY).toString();
    const parkUuidEncryp = CryptoJS.AES.encrypt(uuid, SECRET_KEY).toString();
    localStorage.setItem('parkCode', parkCodeEncryp);
    localStorage.setItem('parkUuid', parkUuidEncryp);
};

export const setPermissions = (permissions) => {
    const permStr = JSON.stringify(permissions);
    const cipher = CryptoJS.AES.encrypt(permStr, SECRET_KEY).toString();
    localStorage.setItem('permissions', cipher);
};

export const getParkCode = () => {
    const data = localStorage.getItem('parkCode');
    if (!data) return null;

    const bytes = CryptoJS.AES.decrypt(data, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
};

export const getParkUuid = () => {
    const data = localStorage.getItem('parkUuid');
    if (!data) return null;

    const bytes = CryptoJS.AES.decrypt(data, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
};

export const getPermissions = () => {
    const data = localStorage.getItem('permissions');
    if (!data) return [];

    const bytes = CryptoJS.AES.decrypt(data, SECRET_KEY);
    const permStr = bytes.toString(CryptoJS.enc.Utf8);
    return JSON.parse(permStr);
};
