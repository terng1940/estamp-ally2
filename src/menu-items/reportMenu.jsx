import { IconParking, IconUsers, IconReportMoney, IconDiscount, IconPrinter, IconFileChart, IconOutbound } from '@tabler/icons-react';
import RoutePaths from 'routes/routePaths';
// import RoutePaths from 'constants/routePaths';

const icons = {
    IconParking: IconParking,
    IconUsers: IconUsers,
    IconReportMoney: IconReportMoney,
    IconDiscount: IconDiscount,
    IconPrinter: IconPrinter,
    IconFileChart: IconFileChart,
    IconOutbound: IconOutbound
};

const reportMenu = {
    id: 'report',
    title: 'รายงาน',
    icon: icons.IconDashboard,
    type: 'group',
    children: [
        {
            id: 'parking-report',
            title: 'รายงานรถเข้าออก',
            type: 'item',
            url: RoutePaths.parkingReport,
            icon: icons.IconParking,
            breadcrumbs: false
        },
        {
            id: 'payment-report',
            title: 'รายงานการชำระเงิน',
            type: 'collapse',
            url: '/payment-report',
            icon: icons.IconReportMoney,
            children: [
                {
                    id: 'payment-report-parking',
                    title: 'การชำระค่าจอดรถ',
                    type: 'item',
                    url: RoutePaths.paymentReportParking,
                    breadcrumbs: false
                },
                {
                    id: 'payment-report-membership-fee',
                    title: 'การชำระค่าสมัครสมาชิก',
                    type: 'item',
                    url: RoutePaths.paymentReportMembershipFee,
                    breadcrumbs: false
                }
            ]
        },
        {
            id: 'discount-report',
            title: 'รายงานการทำส่วนลด',
            type: 'item',
            url: RoutePaths.discountReport,
            icon: icons.IconDiscount,
            breadcrumbs: false
        },
        {
            id: 'reprint-report',
            title: 'รายงานการทำ Reprint',
            type: 'item',
            url: RoutePaths.reprintReport,
            icon: icons.IconPrinter,
            breadcrumbs: false
        }
    ]
};

export default reportMenu;
