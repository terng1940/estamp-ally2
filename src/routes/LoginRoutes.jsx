import { lazy } from 'react';

// project imports
import GuestGuard from 'utils/route-guard/GuestGuard';
import MinimalLayout from 'layout/MinimalLayout';
import NavMotion from 'layout/NavMotion';
import Loadable from 'ui-component/Loadable';
import RouteChangeCaller from './RouteChangeCaller';

const AuthLogin = Loadable(lazy(() => import('views/pages/authentication/authentication/Login')));
const AuthResetPassword = Loadable(lazy(() => import('views/pages/authentication/authentication/ResetPassword')));
const AuthSelectParking = Loadable(lazy(() => import('views/pages/authentication/authentication/SelectParking')));

// ==============================|| AUTH ROUTING ||============================== //

const LoginRoutes = {
    path: '/',
    element: (
        <NavMotion>
            <RouteChangeCaller />
            <GuestGuard>
                <MinimalLayout />
            </GuestGuard>
        </NavMotion>
    ),
    children: [
        {
            path: '/',
            element: <AuthLogin />
        },
        {
            path: '/login',
            element: <AuthLogin />
        },
        {
            path: '/reset-password',
            element: <AuthResetPassword />
        },
        {
            path: '/select-parking',
            element: <AuthSelectParking />
        },
    ]
};

export default LoginRoutes;
