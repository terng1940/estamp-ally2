import { name } from 'dayjs/locale/th';
import { makeAutoObservable } from 'mobx';

const LIMIT = 10;

export class PendingPaymentExpiredStateStore {
    documentReviewList = [];
    total = 0;
    page = 1;
    offset = 0;
    limit = LIMIT;
    srcImageDialog = '';
    filterLicencePlate = '';
    titleWarningDialog = '';
    contentWarningDialog = '';
    isOpenImageDialog = false;
    imageDialogTitle = '';
    isOpenWarningDialog = false;
    isLoding = false;
    vehicleTypeCode = 'ALL';

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    updatePendingDocumentReviewList = (list) => {
        this.documentReviewList = list;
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

    updateIsLoding = (isLoding) => {
        this.isLoding = isLoding;
    };

    updateVehicleTypeCode = (code) => {
        this.vehicleTypeCode = code;
    };

    updateDialogTitle = (name) => {
        this.imageDialogTitle = name;
    };

    clearAll = () => {
        this.documentReviewList = [];
        this.total = 0;
        this.page = 1;
        this.offset = 0;
        this.srcImageDialog = '';
        this.isOpenImageDialog = false;
        this.isLoding = false;
        this.vehicleTypeCode = 'ALL';
    };
}
