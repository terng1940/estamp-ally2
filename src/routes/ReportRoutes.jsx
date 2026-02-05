// src/routes/ReportRoutes.js
import { lazy } from 'react';

// project imports
import AuthGuard from 'utils/route-guard/AuthGuard';
import RouteChangeCaller from './RouteChangeCaller';
import Loadable from 'ui-component/Loadable';
import ReportLayout from 'layout/ReportLayout'; // layout ใหม่ของคุณ
import RoutePaths from 'routes/routePaths';
import { element } from 'prop-types';

// page imports
const ReportPR05 = Loadable(lazy(() => import('views/pages/reportPR05')));
const StampTimeOutReport = Loadable(lazy(() => import('views/pages/stamp-time-out-report')));

const ReportRoutes = {
    path: '/',
    element: (
        <AuthGuard>
            <RouteChangeCaller />
            <ReportLayout />
        </AuthGuard>
    ),
    children: [
        {
            path: RoutePaths.reportPR05,
            element: <ReportPR05 />
        },
        {
            path: RoutePaths.stampTimeOutReport,
            element: <StampTimeOutReport />
        }
    ]
};

export default ReportRoutes;
