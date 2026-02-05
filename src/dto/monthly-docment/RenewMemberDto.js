export class RenewMemberDto {
    constructor({ memberUuid, customerTypeCode, itemMasterCode, vehicleTypeCode }) {
        this.memberUuid = memberUuid;
        this.customerTypeCode = customerTypeCode;
        this.itemMasterCode = itemMasterCode;
        this.vehicleTypeCode = vehicleTypeCode;
    }

    toJSON() {
        return {
            member_uuid: this.memberUuid,
            customer_type_code: this.customerTypeCode,
            item_master_code: this.itemMasterCode,
            vehicle_type_code: this.vehicleTypeCode
        };
    }
}
