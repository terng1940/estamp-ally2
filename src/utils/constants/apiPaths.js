import { transaction } from 'mobx';
import ReportPR05 from 'views/pages/reportPR05';

const ApiPaths = {
    authParking: '/api/v1/employee/auth/parking',
    documentReview: '/api/v1/employee/member/document-review',
    getRejectionReasonAll: '/api/v1/employee/information/rejection-reason-all',
    login: '/api/v1/employee/auth/login',
    me: '/api/v1/employee/me',
    pendingDocumentReview: '/api/v1/employee/member/pending-document-review',
    resetPassword: '/api/v1/employee/reset-password',
    monthlyCustomer: '/api/v1/employee/member/all',
    memberOverview: '/api/v1/employee/member/overview',

    transactionAll: '/api/v1/employee/parking/all',
    transactionOverview: '/api/v1/employee/parking/overview',
    stampTimeout: '/api/v1/employee/parking/stamp-timeout',
    changeLicenceplate: '/api/v1/employee/parking/licence-plate',
    deactivateRegistration: '/api/v1/employee/member/deactivate-registration',

    subscribeMonthlyMemberShip: '/api/v1/employee/member/register',
    uploadfile: '/api/v1/employee/member/upload-file',
    provinceAll: '/api/v1/employee/information/province-all-data',
    documentRequired: '/api/v1/employee/member/document-required',
    brandAll: '/api/v1/employee/information/brand-all',
    vehicleTypeID: '/api/v1/employee/vehicle/type',
    memberInfo: '/api/v1/employee/member/info',

    pendingSubscriptionPaymentsService: '/api/v1/employee/member/pending-payment-all',
    monthlyFee: '/api/v1/employee/calculation/monthly-fee',
    renewMember: '/api/v2/employee/member/renew-membership',
    orderMember: '/api/v1/employee/order/member',
    calculationMonthlyFee: '/api/v1/employee/calculation/monthly-fee',
    paymentCash: '/api/v1/employee/payment/cash',
    paymentCreditCard: '/api/v1/employee/payment/credit-card',
    paymentQR: '/api/v1/employee/payment/qr-generator',
    getDiscount: '/api/v1/employee/calculation/parking-fee',

    exportParkingReport: '/api/v1/employee/report/parking',
    exportPaymentReportMembershipFee: '/api/v1/employee/report/transaction-monthly',
    exportPaymentReportParking: '/api/v1/employee/report/transaction-daily',
    exportEstampReport: '/api/v1/employee/report/estamp',
    exportReprintReport: '',

    parkInfoService: '/api/v1/employee/parking/all',

    parkPaymentReport: '/api/v1/employee/transaction/daily-all',
    stampTimeOutReport: '/api/v1/employee/parking/stamp-timeout-all',
    exportStampTimeOut: '/api/v1/employee/report/stamp-timeout-all',
    membershipPaymentReport: '/api/v1/employee/transaction/monthly-all',
    overviewDailyPayment: '/api/v1/employee/transaction/daily-overview',
    overviewMonthlyPayment: '/api/v1/employee/transaction/monthly-overview',

    invoiceRequest: '/api/v1/employee/invoice/request',
    createInvoice: '/api/v1/employee/invoice/create',
    getInvoice: '/api/v1/employee/invoice/html',
    landInfo: '/api/v1/employee/landlord/info',

    estampReport: '/api/v1/employee/estamp/all',

    getReportPR05: '/api/v1/employee/transaction/all',
    exportReportPR05: '/api/v1/employee/report/transaction-all',

    pendingPaymentExpired: '/api/v1/employee/member/pending-payment-expired',
    editPaymentExpired: '/api/v1/employee/member/edit-payment-expired',

    editStartParking: '/api/v1/employee/member/edit-start-parking',
    editLicensePlate: '/api/v1/employee/member/edit-vehicle',

    editMonthlySubscription: '/api/v1/employee/member/monthly-subscription-file'
};
export default ApiPaths;
