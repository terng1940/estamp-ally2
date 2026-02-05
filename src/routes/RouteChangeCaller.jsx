import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'utils/axios';
import ApiPaths from 'utils/constants/apiPaths';
import { getParkCode, setPermissions } from 'utils/crypto';
import { UserMeRequestDto } from 'dto/user-me/UserMeRequestDto';
import RoutePaths from './routePaths';

export default function RouteChangeCaller() {
    const location = useLocation();
    const navigate = useNavigate();
    const inFlight = useRef(null);

    const onRouteChange = async ({ location, signal, navigate }) => {
        try {
            const parkCode = getParkCode();
            const body = new UserMeRequestDto({ parkCode });

            const res = await axios.get(ApiPaths.me, { params: body.toJSON(), signal });

            if (!res || res.status !== 200) {
                if (location.pathname !== RoutePaths.login && location.pathname !== RoutePaths.resetPassword) {
                    navigate(RoutePaths.login, { replace: true, state: { from: location } });
                }
                return;
            }

            const user = res.data?.data;

            const isLoginFirst = user?.is_login_first;
            const isPasswordExpired = user?.is_password_expired;
            const permissions = user.permissions;

            setPermissions(permissions);

            if (isLoginFirst || isPasswordExpired) {
                if (location.pathname !== RoutePaths.login && location.pathname !== RoutePaths.resetPassword) {
                    navigate(RoutePaths.login, { replace: true, state: { from: location } });
                }
            }
        } catch (err) {
            if (err?.code === 'ERR_CANCELED' || err?.name === 'CanceledError') return;

            const status = err?.response?.status ?? err?.status;
            if (status === 401 && location.pathname !== RoutePaths.login && location.pathname !== RoutePaths.resetPassword) {
                navigate(RoutePaths.login, { replace: true, state: { from: location } });
            }
        }
    };

    useEffect(() => {
        // if (inFlight.current) inFlight.current.abort();

        // const controller = new AbortController();
        // inFlight.current = controller;

        // onRouteChange({ location, signal: controller.signal, navigate }).finally(() => {
        //     if (inFlight.current === controller) inFlight.current = null;
        // });

        // return () => controller.abort();
    }, [location.key, navigate]);

    return null;
}
