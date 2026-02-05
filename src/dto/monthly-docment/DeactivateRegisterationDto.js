export class DeactivateRegisterationDto {
    constructor({ regisMasterUuid }) {
        this.regisMasterUuid = regisMasterUuid;
    }

    toJSON() {
        return {
            member_regis_uuid: this.regisMasterUuid
        };
    }
}
