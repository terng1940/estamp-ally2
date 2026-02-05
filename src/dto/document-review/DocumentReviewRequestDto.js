import { MemberDocumentDto as MemberDocumentRequestDto } from 'dto/member-document/MemberDocumentRequestDto';

export class DocumentReviewRequestDto {
    constructor({ memberRegisUuid, memberDocuments }) {
        this.memberRegisUuid = memberRegisUuid;
        this.memberDocuments = memberDocuments.map((doc) => new MemberDocumentRequestDto(doc));
    }

    toJSON() {
        return {
            member_regis_uuid: this.memberRegisUuid,
            member_documents: this.memberDocuments
        };
    }
}
