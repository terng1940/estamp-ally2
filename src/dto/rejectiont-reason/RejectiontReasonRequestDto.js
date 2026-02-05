export class RejectiontReasonRequestDto {
    constructor({ sortLang }) {
        this.sortLang = sortLang;
    }

    toJSON() {
        return {
            sort_lang: this.sortLang
        };
    }
}
