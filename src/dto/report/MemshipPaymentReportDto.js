export class MembershipPaymentReportDto {
    constructor({ parkCode, paymentTypeCode, startDateTime, endDateTime }) {
        this.parkCode = parkCode;
        this.paymentTypeCode = paymentTypeCode;
        this.startDateTime = startDateTime;
        this.endDateTime = endDateTime;
    }

    toJSON() {
        return {
            park_code: this.parkCode,
            payment_type: this.paymentTypeCode,
            start_datetime: this.startDateTime,
            end_datetime: this.endDateTime
        };
    }
}
