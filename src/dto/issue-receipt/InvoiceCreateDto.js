export class InvoiceCreateDto {
    constructor(data = {}) {
        this.order_uuid = data.order_uuid || '';
        this.transaction_uuid = data.transaction_uuid || '';
        this.item_master_uuid = data.item_master_uuid || '';
    }

    toJSON() {
        return {
            order_uuid: this.order_uuid,
            transaction_uuid: this.transaction_uuid,
            item_master_uuid: this.item_master_uuid
        };
    }
}
