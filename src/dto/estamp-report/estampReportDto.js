export class EstampReportDto {
    constructor({ parkCode, startDateTime, endDateTime, offset, limit }) {
        this.parkCode = parkCode;
        this.startDateTime = startDateTime;
        this.endDateTime = endDateTime;
        this.offset = offset;
        this.limit = limit;
    }

    toJSON() {
        return {
            park_code: this.parkCode,
            start_datetime: this.startDateTime,
            end_datetime: this.endDateTime,
            offset: this.offset,
            limit: this.limit
        };
    }
}
