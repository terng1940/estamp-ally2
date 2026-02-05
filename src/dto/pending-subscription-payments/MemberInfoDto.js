export class MemberInfoDto {
    constructor({ parkUuid, vehicleTypeCode, cardId }) {
        this.parkUuid = parkUuid;
        this.vehicleTypeCode = vehicleTypeCode;
        this.cardId = cardId;
    }

    toJSON() {
        return {
            park_uuid: this.parkUuid,
            vehicle_type_code: this.vehicleTypeCode,
            card_id: this.cardId
        };
    }
}
