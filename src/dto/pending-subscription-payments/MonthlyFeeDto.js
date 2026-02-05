export class MonthlyFeeDto {
    constructor({ park_uuid, member_uuid, customer_type_code, vehicle_type_code, quantity }) {
        this.park_uuid = park_uuid;
        this.member_uuid = member_uuid;
        this.customer_type_code = customer_type_code;
        this.vehicle_type_code = vehicle_type_code;
        this.quantity = quantity;
    }

    toJSON() {
        return {
            park_uuid: this.park_uuid,
            member_uuid: this.member_uuid,
            customer_type_code: this.customer_type_code,
            vehicle_type_code: this.vehicle_type_code,
            quantity: this.quantity
        };
    }
}