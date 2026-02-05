export class EditUploadFileDto {
    constructor({ memberDocumentUuid, memberFileUuid }) {
        this.memberDocumentUuid = memberDocumentUuid;
        this.memberFileUuid = memberFileUuid;
    }

    toJSON() {
        return {
            member_document_uuid: this.memberDocumentUuid,
            member_file_uuid: this.memberFileUuid
        };
    }
}
