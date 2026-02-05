export class ParkPaymentDto {
    constructor({ parkCode, paymentTypeCode, filterKey, filterValue, startDateTime, endDateTime, offset, limit }) {
        this.parkCode = parkCode;
        this.paymentTypeCode = paymentTypeCode;
        this.filterKey = filterKey;
        this.filterValue = filterValue;
        this.startDateTime = startDateTime;
        this.endDateTime = endDateTime;
        this.offset = offset;
        this.limit = limit;
    }

    toJSON() {
        return {
            park_code: this.parkCode,
            payment_type: this.paymentTypeCode,
            filter_key: this.filterKey,
            filter_value: this.filterValue,
            start_datetime: this.startDateTime,
            end_datetime: this.endDateTime,
            offset: this.offset,
            limit: this.limit
        };
    }
}
