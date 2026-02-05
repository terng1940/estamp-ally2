export class ReportPR05Dto {
    constructor({ customerTypeCode, paymentTypeCode, startDateTime, endDateTime }) {
        this.customerTypeCode = customerTypeCode;
        this.paymentTypeCode = paymentTypeCode;
        this.startDateTime = startDateTime;
        this.endDateTime = endDateTime;
    }

    toJSON() {
        return {
            customer_type_code: this.customerTypeCode,
            payment_type_code: this.paymentTypeCode,
            start_datetime: this.startDateTime,
            end_datetime: this.endDateTime
        };
    }
}
