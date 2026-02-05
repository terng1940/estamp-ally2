export class licencePlateDto {
    constructor({ parking_uuid, licence_plate, reason }) {
        this.parking_uuid = parking_uuid;
        this.licence_plate = licence_plate;
        this.reason = reason;
    }

    toJSON() {
        return {
            parking_uuid: this.parking_uuid,
            licence_plate: this.licence_plate,
            reason: this.reason,
        };
    }
}
