export class MembershipPaymentDto {
    constructor({ parkCode, licencePlate, vehicleTypeCode, startDateTime, endDateTime, offset, limit }) {
        this.parkCode = parkCode;
        this.licencePlate = licencePlate;
        this.vehicleTypeCode = vehicleTypeCode;
        this.startDateTime = startDateTime;
        this.endDateTime = endDateTime;
        this.offset = offset;
        this.limit = limit;
    }

    toJSON() {
        return {
            park_code: this.parkCode,
            licence_plate: this.licencePlate,
            vehicle_type_code: this.vehicleTypeCode,
            start_datetime: this.startDateTime,
            end_datetime: this.endDateTime,
            offset: this.offset,
            limit: this.limit
        };
    }
}
