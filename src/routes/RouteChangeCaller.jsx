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

            // ส่ง signal เข้า axios เพื่อให้ abort ได้จริง
            const res = await axios.get(ApiPaths.me, { params: body.toJSON(), signal });

            // อินเตอร์เซปเตอร์ของคุณคืน response เสมอ (รวม error)
            if (!res || res.status !== 200) {
                if (location.pathname !== RoutePaths.login && location.pathname !== RoutePaths.resetPassword) {
                    navigate(RoutePaths.login, { replace: true, state: { from: location } });
                }
                return;
            }

            const user = res.data?.data;
            // console.log(user);

            const isLoginFirst = user?.is_login_first;
            const isPasswordExpired = user?.is_password_expired;
            const permissions = user.permissions;

            setPermissions(permissions);

            // ถ้าเงื่อนไขไม่ผ่าน ให้เด้งกลับ login
            if (isLoginFirst || isPasswordExpired) {
                if (location.pathname !== RoutePaths.login && location.pathname !== RoutePaths.resetPassword) {
                    navigate(RoutePaths.login, { replace: true, state: { from: location } });
                }
            }
        } catch (err) {
            // เช็ค cancel แบบ AbortController / Axios v1
            if (err?.code === 'ERR_CANCELED' || err?.name === 'CanceledError') return;

            // ถ้าเป็น 401 ให้ไป login (กันลูปด้วยการเช็ค path)
            const status = err?.response?.status ?? err?.status;
            if (status === 401 && location.pathname !== RoutePaths.login && location.pathname !== RoutePaths.resetPassword) {
                navigate(RoutePaths.login, { replace: true, state: { from: location } });
            }
            // กรณีอื่นปล่อยผ่าน/จะ log ก็ได้
            // console.error(err);
        }
    };

    useEffect(() => {
        // ยกเลิกคำขอก่อนหน้า ถ้า route เปลี่ยนเร็ว ๆ
        if (inFlight.current) inFlight.current.abort();

        const controller = new AbortController();
        inFlight.current = controller;

        onRouteChange({ location, signal: controller.signal, navigate }).finally(() => {
            if (inFlight.current === controller) inFlight.current = null;
        });

        return () => controller.abort();
    }, [location.key, navigate]); // ยิงทุก navigation (รวม back/forward)

    return null;
}
