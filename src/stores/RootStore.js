import { AuthParkingApiStore } from './auth-parking/AuthParkingApiStore';
import { LoginStateStore } from './login/LoginStateStore';
import { ResetPasswordApiStore } from './reset-password/ResetPasswordApiStore';
import { SelectParkingStateStore } from './select-parking/SelectParkingStateStore';
import { PendingDocumentReviewApiStore } from './pending-document-review/PendingDocumentReviewApiStore';
import { PendingDocumentReviewStateStore } from './pending-document-review/PendingDocumentReviewStateStore';
import { DocumentReviewApiStore } from './document-review/DocumentReviewApiStore';
import { RejectionReasonApiStore } from './information/RejectionReasonApiStore';
import { RejectionReasonStateStore } from './information/RejectionReasonStateStore';

import { MemberOverviewApiStore } from './monthly-customer/MemberOverviewApiStore';
import { MemberOverviewStateStore } from './monthly-customer/MemberOverviewStateStore';
import { MonthlyCustomerApiStore } from './monthly-customer/MonthlyCustomerApiStore';
import { MonthlyCustomerStateStore } from './monthly-customer/MonthlyCustomerStateStore';

import { TransactionApiStore } from './transaction/TransactionApiStore';
import { TransactionStateStore } from './transaction/TransactionStateStore';
import { TransactionOverviewApiStore } from './transaction/TransactionOverviewApiStore';
import { TransactionOverviewStateStore } from './transaction/TransactionOverviewStateStore';
import { StampTimeoutApiStore } from './transaction/StampTimeoutApiStore';
import { StampTimeoutStateStore } from './transaction/StampTimeoutStateStore';
import { ChangeLicenceplateApiStore } from './transaction/ChangeLicenceplateApiStore';
import { ChangeLicenceplateStateStore } from './transaction/ChangeLicenceplateStateStore';

import { PendingSubscriptionPaymentsApiStore } from './pending-subscription/PendingSubscriptionPaymentsApiStore';
import { PendingSubscriptionPaymentsStateStore } from './pending-subscription/PendingSubscriptionPaymentsStateStore';
import { MonthlyFeeApiStore } from './pending-subscription/MonthlyFeeApiStore';
import { OrderMemberApiStore } from './pending-subscription/OrderMemberApiStore';
import { CalculationMonthlyFeeApiStore } from './pending-subscription/CalculationMonthlyFeeApiStore';
import { CalculationMonthlyStateStore } from './pending-subscription/CalculationMonthlyStateStore';

import { BrandAllApiStore } from './subscribe-monthly-member-ship/BrandAllApiStore';
import { BrandAllStateStore } from './subscribe-monthly-member-ship/BrandAllStateStore';
import { DocumentRequiredApiStore } from './subscribe-monthly-member-ship/DocumentRequiredApiStore';
import { DocumentRequiredStateStore } from './subscribe-monthly-member-ship/DocumentRequiredStateStore';
import { ProvinceAllApiStore } from './subscribe-monthly-member-ship/ProvinceAllApiStore';
import { ProvinceAllStateStore } from './subscribe-monthly-member-ship/ProvinceAllStateStore';
import { UploadFileApiStore } from './subscribe-monthly-member-ship/UploadFileApiStore';
import { UploadFileStateStore } from './subscribe-monthly-member-ship/UploadFileStateStore';
import { MemberInfoApiStore } from './subscribe-monthly-member-ship/MemberInfoApiStore';

import { ParkingReportApiStore } from './exportCSV/downloadReportParking/ParkingReportApiStore';
import { ParkingReportStateStore } from './exportCSV/downloadReportParking/ParkingReportStateStore';
import { ParkPaymentReportCSVApiStore } from './exportCSV/dowloadParkPaymentReport/ParkPaymentReportApiStore';
import { MembershipPaymentReportCSVApiStore } from './exportCSV/downloadMembershipPaymentReport/MembershipPaymentReportApiStore';
import { EstampReportCSVApiStore } from './exportCSV/downloadEstampReport/EstampReportApiStore';

import { SubscribeMonthlyApiStore } from './subscribe-monthly-member-ship/SubscribeMonthlyApiStore';
import { SubscribeMonthlyStateStore } from './subscribe-monthly-member-ship/SubscribeMonthlyStateStore';
import { VehicleTypeApiStore } from './subscribe-monthly-member-ship/VehicleTypeApiStore';
import { PaymentQRStateStore } from './pending-subscription/PaymentQRStateStore';
import { PaymentQRApiStore } from './pending-subscription/PaymentQRApiStore';
import { PaymentCashStateStore } from './pending-subscription/PaymentCashStateStore';
import { PaymentCashApiStore } from './pending-subscription/PaymentCashApiStore';
import { RenewMemberApiStore } from './monthly-customer/RenewMemberApiStore';
import { RenewMemberStateStore } from './monthly-customer/RenewMemberStateStore';
import { DeactivateRegistrationApiStore } from './monthly-customer/DeactivateRegistrationApiStore';

import { CreateInvoiceApiStore } from './reprint-invoice/CreateInvoiceApiStore';
import { CreateInvoiceStateStore } from './reprint-invoice/CreateInvoiceStateStore';
import { GetInvoiceApiStore } from './reprint-invoice/GetInvoiceApiStore';
import { InvoiceRequestApiStore } from './reprint-invoice/InvoiceRequestApiStore';
import { InvoiceRequestStateStore } from './reprint-invoice/InvoiceRequestStateStore';
import { LandlordInfoApiStore } from './reprint-invoice/LandlordInfoApiStore';

import { ParkInfoApiStore } from './park-info-report/ParkInfoApiStore';
import { ParkInfoStateStore } from './park-info-report/ParkInfoStateStore';

import { ParkPaymentReportApiStore } from './payment-report/ParkPaymentReportApiStore';
import { ParkPaymentReportStateStore } from './payment-report/ParkPaymentReportStateStore';

import { MembershipPaymentReportApiStore } from './payment-report/MembershipPaymentReportApiStore';
import { MembershipPaymentReportStateStore } from './payment-report/MembershipPaymentReportStateStore';

import { StampTimeOutReportApiStore } from './stamp-timeout-report/StampTimeOutReportApiStore';
import { StampTimeOutReportStateStore } from './stamp-timeout-report/StampTimeOutReportStateStore';
import { ExportStampTimeOutCSVApiStore } from './exportCSV/dowloadStampTimeOutReport/ExportStampTimeOut';
import { EstampReportApiStore } from './estamp-report/EstampReportApiStore';
import { EstampReportStateStore } from './estamp-report/EstampReportStateStore';
import { DiscountApiStore } from './reprint-invoice/DiscountApiStore';
import { DiscountStateStore } from './reprint-invoice/DiscountStateStore';
import { OverviewDailyPaymentApiStore } from './payment-report/OverviewDailyPaymentApiStore';
import { OverviewMonthlyPaymentApiStore } from './payment-report/OverviewMonthlyPaymentApiStore';
import { PaymentCreditCardApiStore } from './pending-subscription/PaymentCreditCardApiStore';

import { GetReportPR05ApiStore } from './report-PR05/GetReportPR05ApiStore';
import { ReportPR05ApiStore } from './report-PR05/ReportPR05ApiStore';

import { PendingPaymentExpiredApiStore } from './pending-payment-expired/PendingPaymentExpiredApiStore';
import { PendingPaymentExpiredStateStore } from './pending-payment-expired/PendingPaymentExpiredStateStore';
import { EditPaymentExpiredApiStore } from './pending-payment-expired/EditPaymentExpiredApiStore';

import { EditStartParkingApiStore } from './monthly-customer/EditStartParkingApiStore';
import { EditLicensePlateApiStore } from './monthly-customer/EditLicensePlateApiStore';
import { EditMonthlySubscriptionApiStore } from './subscribe-monthly-member-ship/EditMonthlySubscription';

export const rootStore = {
    authParkingApiStore: new AuthParkingApiStore(),
    documentReviewApiStore: new DocumentReviewApiStore(),
    rejectionReasonApiStore: new RejectionReasonApiStore(),
    rejectionReasonStateStore: new RejectionReasonStateStore(),
    loginStateStore: new LoginStateStore(),

    memberOverviewApiStore: new MemberOverviewApiStore(),
    memberOverviewStateStore: new MemberOverviewStateStore(),
    monthlyCustomerApiStore: new MonthlyCustomerApiStore(),
    monthlyCustomerStateStore: new MonthlyCustomerStateStore(),

    transactionApiStore: new TransactionApiStore(),
    transactionStateStore: new TransactionStateStore(),
    transactionOverviewApiStore: new TransactionOverviewApiStore(),
    transactionOverviewStateStore: new TransactionOverviewStateStore(),
    stampTimeoutApiStore: new StampTimeoutApiStore(),
    stampTimeoutStateStore: new StampTimeoutStateStore(),
    changeLicenceplateApiStore: new ChangeLicenceplateApiStore(),
    changeLicenceplateStateStore: new ChangeLicenceplateStateStore(),

    pendingDocumentReviewApiStore: new PendingDocumentReviewApiStore(),
    pendingDocumentReviewStateStore: new PendingDocumentReviewStateStore(),

    pendingSubscriptionPaymentsApiStore: new PendingSubscriptionPaymentsApiStore(),
    pendingSubscriptionPaymentsStateStore: new PendingSubscriptionPaymentsStateStore(),
    monthlyFeeApiStore: new MonthlyFeeApiStore(),
    orderMemberApiStore: new OrderMemberApiStore(),
    calculationMonthlyFeeApiStore: new CalculationMonthlyFeeApiStore(),
    calculationMonthlyStateStore: new CalculationMonthlyStateStore(),
    paymentQRStateStore: new PaymentQRStateStore(),
    paymentQRApiStore: new PaymentQRApiStore(),
    paymentCashStateStore: new PaymentCashStateStore(),
    paymentCashApiStore: new PaymentCashApiStore(),
    paymentCreditCardApiStore: new PaymentCreditCardApiStore(),
    overviewDailyPaymentApiStore: new OverviewDailyPaymentApiStore(),
    overviewMonthlyPaymentApiStore: new OverviewMonthlyPaymentApiStore(),
    renewMemberApiStore: new RenewMemberApiStore(),
    renewMemberStateStore: new RenewMemberStateStore(),
    memberInfoApiStore: new MemberInfoApiStore(),
    deactivateRegistrationApiStore: new DeactivateRegistrationApiStore(),

    brandAllApiStore: new BrandAllApiStore(),
    brandAllStateStore: new BrandAllStateStore(),
    documentRequiredApiStore: new DocumentRequiredApiStore(),
    documentRequiredStateStore: new DocumentRequiredStateStore(),
    provinceAllApiStore: new ProvinceAllApiStore(),
    provinceAllStateStore: new ProvinceAllStateStore(),
    uploadFileApiStore: new UploadFileApiStore(),
    uploadFileStateStore: new UploadFileStateStore(),
    vehicleTypeApiStore: new VehicleTypeApiStore(),

    resetPasswordApiStore: new ResetPasswordApiStore(),
    selectParkingStateStore: new SelectParkingStateStore(),

    createInvoiceApiStore: new CreateInvoiceApiStore(),
    createInvoiceStateStore: new CreateInvoiceStateStore(),
    getInvoiceApiStore: new GetInvoiceApiStore(),
    invoiceRequestApiStore: new InvoiceRequestApiStore(),
    invoiceRequestStateStore: new InvoiceRequestStateStore(),
    landlordInfoApiStore: new LandlordInfoApiStore(),
    discountApiStore: new DiscountApiStore(),
    discountStateStore: new DiscountStateStore(),

    parkingReportApiStore: new ParkingReportApiStore(),
    parkingReportStateStore: new ParkingReportStateStore(),
    parkPaymentReportCSVApiStore: new ParkPaymentReportCSVApiStore(),
    membershipPaymentReportCSVApiStore: new MembershipPaymentReportCSVApiStore(),
    estampReportCSVApiStore: new EstampReportCSVApiStore(),

    subscribeMonthlyApiStore: new SubscribeMonthlyApiStore(),
    subscribeMonthlyStateStore: new SubscribeMonthlyStateStore(),

    parkInfoApiStore: new ParkInfoApiStore(),
    parkInfoStateStore: new ParkInfoStateStore(),
    stampTimeOutReportApiStore: new StampTimeOutReportApiStore(),
    stampTimeOutReportStateStore: new StampTimeOutReportStateStore(),
    exportStampTimeOutCSVApiStore: new ExportStampTimeOutCSVApiStore(),

    parkPaymentReportApiStore: new ParkPaymentReportApiStore(),
    parkPaymentReportStateStore: new ParkPaymentReportStateStore(),

    membershipPaymentReportApiStore: new MembershipPaymentReportApiStore(),
    membershipPaymentReportStateStore: new MembershipPaymentReportStateStore(),

    estampReportApiStore: new EstampReportApiStore(),
    estampReportStateStore: new EstampReportStateStore(),

    getReportPR05ApiStore: new GetReportPR05ApiStore(),
    reportPR05ApiStore: new ReportPR05ApiStore(),

    pendingPaymentExpiredApiStore: new PendingPaymentExpiredApiStore(),
    pendingPaymentExpiredStateStore: new PendingPaymentExpiredStateStore(),
    editPaymentExpiredApiStore: new EditPaymentExpiredApiStore(),

    editStartParkingApiStore: new EditStartParkingApiStore(),
    editLicensePlateApiStore: new EditLicensePlateApiStore(),
    editMonthlySubscriptionApiStore: new EditMonthlySubscriptionApiStore()
};
