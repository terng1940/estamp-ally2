import { makeAutoObservable } from 'mobx';

const LIMIT = 10;

export class PendingSubscriptionPaymentsStateStore {
    pendingPaymentList = [];
    total = 0;
    page = 1;
    offset = 0;
    limit = LIMIT;
    srcImageDialog = '';
    filterLicencePlate = '';
    titleWarningDialog = '';
    contentWarningDialog = '';
    isOpenImageDialog = false;
    isOpenWarningDialog = false;
    isLoading = false;
    vehicleTypeCode = 'ALL';

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    updatePendingPaymentList = (list) => {
        this.pendingPaymentList = list;
    };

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

    updateSrcImageDialog = (src) => {
        this.srcImageDialog = src;
    };

    updateFilterLicencePlate = (licencePlate) => {
        this.filterLicencePlate = licencePlate;
    };

    updateTitleWarningDialog = (title) => {
        this.titleWarningDialog = title;
    };

    updateContentWarningDialog = (content) => {
        this.contentWarningDialog = content;
    };

    updateIsOpenImageDialog = (isOpen) => {
        this.isOpenImageDialog = isOpen;
    };

    updateIsOpenWarningDialog = (isOpen) => {
        this.isOpenWarningDialog = isOpen;
    };

    updateIsLoading = (isLoding) => {
        this.isLoading = isLoding;
    };

    updateVehicleTypeCode = (code) => {
        this.vehicleTypeCode = code;
    };

    clearAll = () => {
        this.pendingPaymentList = [];
        this.total = 0;
        this.page = 1;
        this.offset = 0;
        this.srcImageDialog = '';
        this.isOpenImageDialog = false;
        this.isLoading = false;
        this.vehicleTypeCode = 'ALL';
    };
}
