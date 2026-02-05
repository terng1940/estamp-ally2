export class StamptimeoutDTO {
    constructor({ parking_uuid, reason }) {
        this.parking_uuid = parking_uuid;
        this.reason = reason;
    }

    toJSON() {
        return {
            parking_uuid: this.parking_uuid,
            reason: this.reason,
        };
    }
}
