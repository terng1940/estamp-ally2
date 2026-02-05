export class MemberOverviewDto {
    constructor({ parkCode, vehicleTypeCode}) {
        this.parkCode = parkCode;
        this.vehicleTypeCode = vehicleTypeCode
    }

    toJSON() {
        return {
            park_code: this.parkCode,
            vehicle_type_code: this.vehicleTypeCode,
        };
    }
}
