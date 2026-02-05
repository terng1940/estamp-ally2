export class InvoiceRequestDto {
    constructor(data = {}) {
        this.order_uuid = data.order_uuid || '';
        this.transaction_uuid = data.transaction_uuid || '';
        this.item_master_uuid = data.item_master_uuid || '';
        this.customer_name = data.customer_name || '';
        this.customer_tax_id = data.customer_tax_id || '';

        this.customer_address = {
            address_no: data.customer_address?.address_no || '',
            village: data.customer_address?.village || null,
            village_no: data.customer_address?.village_no || '',
            alley: data.customer_address?.alley || null,
            street: data.customer_address?.street || null,
            sub_district: data.customer_address?.sub_district || 'แสง',
            district: data.customer_address?.district || '',
            province: data.customer_address?.province || '',
            zip_code: data.customer_address?.zip_code || ''
        };

        this.delivery_method = data.delivery_method || '';
        this.delivery_destination = data.delivery_destination || '';
        this.entity_type = data.entity_type || '';
    }

    toJSON() {
        return {
            order_uuid: this.order_uuid,
            item_master_uuid: this.item_master_uuid,
            transaction_uuid: this.transaction_uuid,
            customer_name: this.customer_name,
            customer_tax_id: this.customer_tax_id,
            customer_address: {
                address_no: this.customer_address.address_no,
                village: this.customer_address.village,
                village_no: this.customer_address.village_no,
                alley: this.customer_address.alley,
                street: this.customer_address.street,
                sub_district: this.customer_address.sub_district,
                district: this.customer_address.district,
                province: this.customer_address.province,
                zip_code: this.customer_address.zip_code
            },
            delivery_method: this.delivery_method,
            delivery_destination: this.delivery_destination,
            entity_type: this.entity_type
        };
    }
}
