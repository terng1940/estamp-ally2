export class PendingDocumentReviewRequestDto {
    constructor({ parkCode, licencePlate, offset, limit }) {
        this.parkCode = parkCode;
        this.licencePlate = licencePlate;
        this.offset = offset;
        this.limit = limit;
    }

    toJSON() {
        return {
            park_code: this.parkCode,
            licence_plate: this.licencePlate,
            offset: this.offset,
            limit: this.limit
        };
    }
}
