import { IconCar, IconParking, IconUsers, IconCards, IconClipboardData } from '@tabler/icons-react';
import RoutePaths from 'routes/routePaths';

const icons = {
    IconCar: IconCar,
    IconParking: IconParking,
    IconUsers: IconUsers,
    IconCards: IconCards,
    IconClipboardData: IconClipboardData
};

const manageMenu = {
    id: 'manage',
    title: 'การจัดการ',
    icon: icons.IconDashboard,
    type: 'group',
    children: [
        {
            id: 'parking-transaction',
            title: 'จัดการรถเข้าออก',
            type: 'item',
            url: RoutePaths.manageParkingTransaction,
            icon: icons.IconCar,
            breadcrumbs: false
        },
        {
            id: 'monthly-customer-info',
            title: 'จัดการข้อมูลลูกค้ารายเดือน',
            type: 'collapse',
            url: RoutePaths.manageMonthlyCustomerInfo,
            icon: icons.IconUsers,
            children: [
                {
                    id: 'monthly-customer-infomation',
                    title: 'ข้อมูลลูกค้ารายเดือน',
                    type: 'item',
                    url: RoutePaths.manageMonthlyCustomerInfo,
                    breadcrumbs: false
                },
                {
                    id: 'subscribe-monthly-membership',
                    title: 'สมัครสมาชิกรายเดือน',
                    type: 'item',
                    url: RoutePaths.subscribeMonthlyMembership,
                    breadcrumbs: false
                },
                {
                    id: 'review-registration-request',
                    title: 'ตรวจสอบคำร้องการสมัคร',
                    type: 'item',
                    url: RoutePaths.manageReviewRegistrationRequest,
                    breadcrumbs: false
                },
                {
                    id: 'pending-subscription-payments',
                    title: 'รายการรอชำระค่าสมัคร',
                    type: 'item',
                    url: RoutePaths.pendingSubscriptionPayments,
                    breadcrumbs: false
                },
                {
                    id: 'pending-payment-expired',
                    title: 'รายการชำระที่หมดอายุ',
                    type: 'item',
                    url: RoutePaths.pendingPaymentExpired,
                    breadcrumbs: false
                }
            ]
        },
        {
            id: 'manage-payment',
            title: 'จัดการการชำระ',
            type: 'collapse',
            url: '/issue-receipt',
            icon: icons.IconCards,
            children: [
                {
                    id: 'issue-receipt',
                    title: 'การชำระค่าจอดรถ',
                    type: 'item',
                    url: RoutePaths.issueReceipt,
                    breadcrumbs: false
                },
                {
                    id: 'issue-tax',
                    title: 'การชำระค่าสมัครสมาชิก',
                    type: 'item',
                    url: RoutePaths.issueTax,
                    breadcrumbs: false
                }
            ]
        },
        {
            id: 'manage-qrcode',
            title: 'จัดการลานจอด',
            type: 'collapse',
            url: '/manage-qrcode',
            icon: icons.IconClipboardData,
            children: [
                {
                    id: 'change-shift',
                    title: 'QR ตัดกะ',
                    type: 'item',
                    url: RoutePaths.changeShift,
                    breadcrumbs: false
                }
            ]
        }
    ]
};

export default manageMenu;
