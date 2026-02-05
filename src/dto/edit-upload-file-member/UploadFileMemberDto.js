export class UploadFileMemberDto {
    constructor({ file, parkUuid, documentTypeUuid }) {
        this.parkUuid = parkUuid;
        this.documentTypeUuid = documentTypeUuid;
        this.file = file;
    }

    toJSON() {
        return {
            park_uuid: this.parkUuid,
            document_type_uuid: this.documentTypeUuid,
            file: this.file
        };
    }
}
