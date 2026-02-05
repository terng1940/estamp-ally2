export class TransactionOverviewDto {
    constructor({ parkCode, startDateTime, endDateTime}) {
        this.parkCode = parkCode;
        this.startDateTime = startDateTime
        this.endDateTime = endDateTime
    }

    toJSON() {
        return {
            park_code: this.parkCode,
            start_datetime: this.startDateTime,
            end_datetime: this.endDateTime,
        };
    }
}
