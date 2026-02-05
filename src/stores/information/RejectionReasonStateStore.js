import { makeAutoObservable } from 'mobx';

export class RejectionReasonStateStore {
    rejectionReasonList = [];

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    updateRejectionReasonList = (list) => {
        this.rejectionReasonList = list;
    };

    clearAll = () => {
        this.rejectionReasonList = [];
    };
}
