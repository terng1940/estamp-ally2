export class UserAuthRequestDto {
    constructor({ email, password, fcmToken, deviceId }) {
        this.email = email;
        this.password = password;
        this.fcmToken = fcmToken;
        this.deviceId = deviceId;
    }

    toJSON() {
        return {
            email: this.email ?? null,
            password: this.password ?? null,
            fcm_token: this.fcmToken ?? null,
            device_id: this.deviceId ?? null,
            system_code: 'ALLY'
        };
    }
}
