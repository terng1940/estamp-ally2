export class StampTimeOutDto {
    constructor({ parkCode, customerTypeCode, startDateTime, endDateTime, offset, limit }) {
        this.parkCode = parkCode;
        this.customerTypeCode = customerTypeCode;
        this.startDateTime = startDateTime;
        this.endDateTime = endDateTime;
        this.offset = offset;
        this.limit = limit;
    }

    toJSON() {
        return {
            park_code: this.parkCode,
            customer_type_code: this.customerTypeCode,
            start_datetime: this.startDateTime,
            end_datetime: this.endDateTime,
            offset: this.offset,
            limit: this.limit
        };
    }
}
