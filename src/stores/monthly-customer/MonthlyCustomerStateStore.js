import { makeAutoObservable } from 'mobx';

const LIMIT = 10;

export class MonthlyCustomerStateStore {
    total = 0;
    page = 1;
    offset = 0;
    limit = LIMIT;
    isLoading = false;

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    updateTotal = (total) => {
        this.total = total;
    };

    updatePage = (page) => {
        this.page = page;
    };

    updateOffset = (offset) => {
        this.offset = offset;
    };

    updateLimit = (limit) => {
        this.limit = limit;
    };

    updateIsLoading = (isLoading) => {
        this.isLoading = isLoading;
    };

    clearAll = () => {
        this.total = 0;
        this.page = 1;
        this.offset = 0;
        this.isLoading = false;
    };
}
