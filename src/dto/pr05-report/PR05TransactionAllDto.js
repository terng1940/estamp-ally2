export class PR05TransactionAllDto {
    constructor({ customerTypeCode, paymentTypeCode, startDateTime, endDateTime, offset, limit }) {
        this.customerTypeCode = customerTypeCode;
        this.paymentTypeCode = paymentTypeCode;
        this.startDateTime = startDateTime;
        this.endDateTime = endDateTime;
        this.offset = offset;
        this.limit = limit;
    }

    toJSON() {
        return {
            customer_type_code: this.customerTypeCode,
            payment_type_code: this.paymentTypeCode,
            start_datetime: this.startDateTime,
            end_datetime: this.endDateTime,
            offset: this.offset,
            limit: this.limit
        };
    }
}
