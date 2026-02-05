export class DiscountDto {
       constructor({ parkCode, deviceName, licensePlate , parkQrCode}) {
        this.parkCode = parkCode;
        this.deviceName = deviceName;
        this.licensePlate = licensePlate;
        this.parkQrCode = parkQrCode;
    }

    toJSON() {
        return {
            park_code: this.parkCode,
            device_name: this.deviceName,
            license_plate: this.licensePlate,
            park_qr_code: this.parkQrCode,
        };
    }
}