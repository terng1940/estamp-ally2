export class UploadFileDto {
    constructor({ file, parkUuid, documentTypeUuid }) {
        this.park_uuid = parkUuid;
        this.document_type_uuid = documentTypeUuid;
        this.file = file;
    }

    toFormData() {
        const formData = new FormData();
        formData.append('file', this.file);
        formData.append('park_uuid', this.park_uuid);
        formData.append('document_type_uuid', this.document_type_uuid);
        return formData;
    }
}
