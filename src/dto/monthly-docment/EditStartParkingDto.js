export class EditStartParkingDto {
    constructor({ memberUuid, startDate }) {
        this.memberUuid = memberUuid;
        this.startDate = startDate;
    }

    toJSON() {
        return {
            member_uuid: this.memberUuid,
            start_date: this.startDate
        };
    }
}
