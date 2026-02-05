export class UserMeRequestDto {
    constructor({ parkCode }) {
        this.parkCode = parkCode;
    }

    toJSON() {
        return {
            park_code: this.parkCode ?? null,
            system_code: 'ALLY'
        };
    }
}
