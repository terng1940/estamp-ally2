export class EditPaymentExpiredDto {
    constructor({ memberUuid, expiryDate }) {
        this.memberUuid = memberUuid;
        this.expiryDate = expiryDate;
    }

    toJSON() {
        return {
            member_uuid: this.memberUuid,
            expiry_date: this.expiryDate
        };
    }
}
