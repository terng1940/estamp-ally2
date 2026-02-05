import CryptoJS from 'crypto-js';

const SECRET_KEY = import.meta.env.VITE_SECRET_KEY || 'fallback-dev-key';

export const setParkingMaster = (code, uuid) => {
    // const parkCodeEncryp = CryptoJS.AES.encrypt(code, SECRET_KEY).toString();
    // const parkUuidEncryp = CryptoJS.AES.encrypt(uuid, SECRET_KEY).toString();
    // localStorage.setItem('parkCode', parkCodeEncryp);
    // localStorage.setItem('parkUuid', parkUuidEncryp);

    localStorage.setItem('parkCode', code);
    localStorage.setItem('parkUuid', uuid);
};

export const setPermissions = (permissions) => {
    // const permStr = JSON.stringify(permissions);
    // const cipher = CryptoJS.AES.encrypt(permStr, SECRET_KEY).toString();
    // localStorage.setItem('permissions', cipher);

    localStorage.setItem('permissions', JSON.stringify(permissions));
};

export const getParkCode = () => {
    // const data = localStorage.getItem('parkCode');
    // if (!data) return null;

    // const bytes = CryptoJS.AES.decrypt(data, SECRET_KEY);
    // return bytes.toString(CryptoJS.enc.Utf8);

    const data = localStorage.getItem('parkCode');
    if (!data) return null;

    try {
        // ลองถอดรหัสก่อน
        const bytes = CryptoJS.AES.decrypt(data, SECRET_KEY);
        const decoded = bytes.toString(CryptoJS.enc.Utf8);
        return decoded || data; // ถ้าถอดรหัสไม่ได้ (เป็นค่าตรงๆ) ให้ส่ง data กลับไปเลย
    } catch (e) {
        return data; // ถ้า Error ให้ถือว่าเป็น Plain text
    }
};

export const getParkUuid = () => {
    // const data = localStorage.getItem('parkUuid');
    // if (!data) return null;

    // const bytes = CryptoJS.AES.decrypt(data, SECRET_KEY);
    // return bytes.toString(CryptoJS.enc.Utf8);

    const data = localStorage.getItem('parkUuid');
    if (!data) return null;

    try {
        const bytes = CryptoJS.AES.decrypt(data, SECRET_KEY);
        const decoded = bytes.toString(CryptoJS.enc.Utf8);
        return decoded || data;
    } catch (e) {
        return data;
    }
};

export const getPermissions = () => {
    // const data = localStorage.getItem('permissions');
    // if (!data) return [];

    // const bytes = CryptoJS.AES.decrypt(data, SECRET_KEY);
    // const permStr = bytes.toString(CryptoJS.enc.Utf8);
    // return JSON.parse(permStr);

    const data = localStorage.getItem('permissions');
    if (!data) return [];

    try {
        const bytes = CryptoJS.AES.decrypt(data, SECRET_KEY);
        const permStr = bytes.toString(CryptoJS.enc.Utf8);

        return JSON.parse(permStr || data);
    } catch (e) {
        try {
            return JSON.parse(data);
        } catch (innerError) {
            return [];
        }
    }
};
