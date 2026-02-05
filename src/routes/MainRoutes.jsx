import { lazy } from 'react';

// project imports
import AuthGuard from 'utils/route-guard/AuthGuard';
import MainLayout from 'layout/MainLayout';
import Loadable from 'ui-component/Loadable';
import RoutePaths from 'routes/routePaths';
import RouteChangeCaller from './RouteChangeCaller';
import { element } from 'prop-types';

const Overview = Loadable(lazy(() => import('views/overview')));
const ManageParkingTransaction = Loadable(lazy(() => import('views/manage/parking-transaction')));
const ManageMonthlyCustomerInfo = Loadable(lazy(() => import('views/manage/manage-monthly-customer-info/monthly-customer-info')));
const ManageReviewRegistrationRequest = Loadable(
    lazy(() => import('views/manage/manage-monthly-customer-info/review-registration-request'))
);
const SubscribeMonthlyMembership = Loadable(lazy(() => import('views/manage/manage-monthly-customer-info/subscribe-monthly-membership')));
const PendingSubscriptionPayments = Loadable(lazy(() => import('views/manage/manage-monthly-customer-info/pending-subscription-payments')));
const IssueReceipt = Loadable(lazy(() => import('views/manage/manage-payments/issue-receipt')));
const IssueTax = Loadable(lazy(() => import('views/manage/manage-payments/issue-tax')));
const PendingPaymentExpired = Loadable(lazy(() => import('views/manage/manage-monthly-customer-info/payment-expired')));

const ParkingReport = Loadable(lazy(() => import('views/report/parking-report')));
const PaymentReportMembershipFee = Loadable(lazy(() => import('views/report/payment-report/payment-report-membership-fee')));
const PaymentReportParking = Loadable(lazy(() => import('views/report/payment-report/payment-report-parking')));
const DiscountReport = Loadable(lazy(() => import('views/report/dicount-report')));
const ReprintReport = Loadable(lazy(() => import('views/report/reprint-report')));
const ChangeShift = Loadable(lazy(() => import('views/manage/manage-qrcode/change-shift')));

const MainRoutes = {
    path: '/',
    element: (
        <AuthGuard>
            <RouteChangeCaller />
            <MainLayout />
        </AuthGuard>
    ),
    children: [
        {
            path: '/',
            element: <Overview />
        },
        {
            path: RoutePaths.overview,
            element: <Overview />
        },
        {
            path: RoutePaths.manageParkingTransaction,
            element: <ManageParkingTransaction />
        },
        {
            path: RoutePaths.manageMonthlyCustomerInfo,
            element: <ManageMonthlyCustomerInfo />
        },
        {
            path: RoutePaths.subscribeMonthlyMembership,
            element: <SubscribeMonthlyMembership />
        },
        {
            path: RoutePaths.manageReviewRegistrationRequest,
            element: <ManageReviewRegistrationRequest />
        },
        {
            path: RoutePaths.pendingSubscriptionPayments,
            element: <PendingSubscriptionPayments />
        },
        {
            path: RoutePaths.pendingPaymentExpired,
            element: <PendingPaymentExpired />
        },
        {
            path: RoutePaths.issueReceipt,
            element: <IssueReceipt />
        },
        {
            path: RoutePaths.issueTax,
            element: <IssueTax />
        },
        {
            path: RoutePaths.changeShift,
            element: <ChangeShift />
        },

        {
            path: RoutePaths.parkingReport,
            element: <ParkingReport />
        },
        {
            path: RoutePaths.paymentReportMembershipFee,
            element: <PaymentReportMembershipFee />
        },
        {
            path: RoutePaths.paymentReportParking,
            element: <PaymentReportParking />
        },
        {
            path: RoutePaths.discountReport,
            element: <DiscountReport />
        },
        {
            path: RoutePaths.reprintReport,
            element: <ReprintReport />
        }
    ]
};

export default MainRoutes;
