export class PendingSubscriptionPaymentsDto {
    constructor({ parkCode, startDate, endDate, offset, limit }) {
        this.parkCode = parkCode;
        this.startDate = startDate;
        this.endDate = endDate;
        this.offset = offset;
        this.limit = limit;
    }

    toJSON() {
        return {
            park_code: this.parkCode,
            start_datetime: this.startDate,
            end_datetime: this.endDate,
            offset: this.offset,
            limit: this.limit
        };
    }
}
