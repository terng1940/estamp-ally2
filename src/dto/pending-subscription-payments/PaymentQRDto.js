export class PaymentQRDto {
    constructor({ orderUuid }) {
        this.orderUuid = orderUuid;
    }

    toJSON() {
        return {
            order_uuid: this.orderUuid,
           
        };
    }
}