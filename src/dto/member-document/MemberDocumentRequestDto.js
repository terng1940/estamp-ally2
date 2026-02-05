export class MemberDocumentDto {
    constructor({ memberDocumentUuid, rejectionReasonUuid, status }) {
        this.memberDocumentUuid = memberDocumentUuid;
        this.rejectionReasonUuid = rejectionReasonUuid;
        this.status = status;
    }

    toJSON() {
        return {
            member_document_uuid: this.memberDocumentUuid,
            rejection_reason_uuid: this.rejectionReasonUuid,
            status: this.status
        };
    }
}
