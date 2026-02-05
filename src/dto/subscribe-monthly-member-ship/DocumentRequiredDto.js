export class DocumentRequiredDto {
  constructor({ customer_type_code, park_uuid}) {
    this.customer_type_code = customer_type_code;
    this.park_uuid = park_uuid;
  }

  toJSON() {
    return {
      customer_type_code: this.customer_type_code,
      park_uuid: this.park_uuid,
    };
  }
}