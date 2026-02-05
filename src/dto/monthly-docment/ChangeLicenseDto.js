export class ChangeLicenseDto {
    constructor({ vehicleUuid, vehicleTypeUuid, plateNumber, plateProvinceUuid, carBrandUuid, carColor, reason }) {
        this.vehicleUuid = vehicleUuid;
        this.vehicleTypeUuid = vehicleTypeUuid;
        this.plateNumber = plateNumber;
        this.plateProvinceUuid = plateProvinceUuid;
        this.carBrandUuid = carBrandUuid;
        this.carColor = carColor;
        this.reason = reason;

    }

    toJSON() {
        return {
            vehicle_uuid: this.vehicleUuid,
            vehicle_type_uuid: this.vehicleTypeUuid,
            plate_number: this.plateNumber,
            plate_province_uuid: this.plateProvinceUuid,
            car_brand_uuid: this.carBrandUuid,
            car_color: this.carColor,
            reason: this.reason
        };
    }
}
