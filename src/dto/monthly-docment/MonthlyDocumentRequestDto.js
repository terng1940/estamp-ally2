export class PendingMonthlyCustomerInfoDto {
    constructor({ parkCode, filterValue, filterKey, vehicleTypeCode, offset, limit }) {
        this.parkCode = parkCode;
        this.filterKey = filterKey;
        this.filterValue = filterValue;
        this.vehicleTypeCode = vehicleTypeCode;
        this.offset = offset;
        this.limit = limit;
    }

    toJSON() {
        return {
            park_code: this.parkCode,
            filter_key: this.filterKey,
            filter_value: this.filterValue,
            vehicle_type_code: this.vehicleTypeCode,
            offset: this.offset,
            limit: this.limit
        };
    }
}
