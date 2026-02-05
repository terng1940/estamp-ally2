export class PaymentCreditCardDto {
    constructor({ orderUuid, orderRef, amountPaid, deviceName }) {
        this.orderUuid = orderUuid;
        this.orderRef = orderRef;
        this.amountPaid = amountPaid;
        this.deviceName = deviceName;
    }

    toJSON() {
        return {
            order_uuid: this.orderUuid,
            order_ref: this.orderRef,
            amount_paid: this.amountPaid,
            device_name: this.deviceName
        };
    }
}
