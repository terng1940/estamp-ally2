export class MemberUuidDto {
    constructor({ member_uuid, item_master_code }) {
        this.member_uuid = member_uuid;
        this.item_master_code = item_master_code;
    }

    toJSON() {
        return {
            member_uuid: this.member_uuid,
            item_master_code: this.item_master_code
        };
    }
}
