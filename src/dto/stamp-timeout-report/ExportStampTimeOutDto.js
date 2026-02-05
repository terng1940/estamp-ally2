export class ExportStampTimeOutDto {
    constructor({ parkCode, customerTypeCode, startDateTime, endDateTime }) {
        this.parkCode = parkCode;
        this.customerTypeCode = customerTypeCode;
        this.startDateTime = startDateTime;
        this.endDateTime = endDateTime;
    }

    toJSON() {
        return {
            park_code: this.parkCode,
            customer_type_code: this.customerTypeCode,
            start_datetime: this.startDateTime,
            end_datetime: this.endDateTime
        };
    }
}
