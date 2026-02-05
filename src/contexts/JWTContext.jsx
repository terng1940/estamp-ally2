import PropTypes from 'prop-types';
import FingerprintJS from '@fingerprintjs/fingerprintjs';
import { createContext, useEffect, useReducer } from 'react';

// third-party
import { Chance } from 'chance';
import { jwtDecode } from 'jwt-decode';

// reducer - state management
import { LOGIN, LOGOUT } from 'store/actions';
import accountReducer from 'store/accountReducer';

// project imports
import Loader from 'ui-component/Loader';
import axios from 'utils/axios';
import { useStores } from './StoreContext';
import ApiPaths from 'utils/constants/apiPaths';
import { UserAuthRequestDto } from 'dto/user-auth/UserAuthRequestDto';
import { UserMeRequestDto } from 'dto/user-me/UserMeRequestDto';
import { getParkCode, setPermissions } from 'utils/crypto';

const chance = new Chance();

// constant
const initialState = {
    isLoggedIn: false,
    isInitialized: false,
    user: null
};

const verifyToken = (serviceToken) => {
    if (!serviceToken) {
        return false;
    }
    const decoded = jwtDecode(serviceToken);
    /**
     * Property 'exp' does not exist on type '<T = unknown>(token, options) => T'.
     */
    return decoded.exp > Date.now() / 1000;
};

const setSession = (serviceToken) => {
    if (serviceToken) {
        localStorage.setItem('serviceToken', serviceToken);
        axios.defaults.headers.common.Authorization = `Bearer ${serviceToken}`;
    } else {
        localStorage.removeItem('serviceToken');
        localStorage.removeItem('parkCode');
        localStorage.removeItem('parkUuid');
        localStorage.removeItem('userAuthorization');
        localStorage.removeItem('permissions');
        delete axios.defaults.headers.common.Authorization;
    }
};

// ==============================|| JWT CONTEXT & PROVIDER ||============================== //
const JWTContext = createContext(null);

export const JWTProvider = ({ children }) => {
    const { loginStateStore } = useStores();
    const [state, dispatch] = useReducer(accountReducer, initialState);

    useEffect(() => {
        const init = async () => {
            try {
                // const serviceToken = window.localStorage.getItem('serviceToken');
                // if (serviceToken && verifyToken(serviceToken)) {
                //     setSession(serviceToken);
                //     me();
                // } else {
                //     dispatch({
                //         type: LOGOUT
                //     });
                // }

                dispatch({
                    type: LOGIN,
                    payload: {
                        isLoggedIn: true,
                        user: { name: 'Mock User', role: 'admin' }
                    }
                });
            } catch (err) {
                // console.error(err);
                // dispatch({
                //     type: LOGOUT
                // });
            }
        };

        init();
    }, []);

    const me = async () => {
        // const parkCode = getParkCode();
        // const body = new UserMeRequestDto({
        //     parkCode: parkCode
        // });
        // const response = await axios.get(ApiPaths.me, { params: body.toJSON() });
        // const { status, data } = response;
        // if (status != 200) {
        //     setSession(null);
        //     dispatch({
        //         type: LOGOUT
        //     });
        //     return;
        // }
        // const resData = data?.data;
        // const permissions = resData.permissions;
        // setPermissions(permissions);
        // dispatch({
        //     type: LOGIN,
        //     payload: {
        //         isLoggedIn: true,
        //         user: resData
        //     }
        // });
        return;
    };

    const login = async (email, password) => {
        try {
            setSession(null); //clear session storahe
            const fp = await FingerprintJS.load();
            const result = await fp.get();
            const visitorId = result.visitorId;
            const body = new UserAuthRequestDto({
                email: email,
                password: password,
                deviceId: visitorId
            });
            const response = await axios.post(ApiPaths.login, body);
            const { status, data } = response;
            const resData = data?.data;
            const loginFailedXax = resData?.login_failed_max;
            const loginFailedCount = resData?.login_failed_count;
            const lockoutMinutes = resData?.lockout_minutes;
            if (status != 200) {
                if (status == 401) {
                    loginStateStore.updateContentLoginFailedDialog(
                        `อีเมลหรือรหัสผ่านไม่ถูกต้อง, คุณยังสามารถเข้าสู่ระบบได้อีก ${loginFailedXax - loginFailedCount} ครั้ง`
                    );
                    loginStateStore.updateIsOpenLoginFailedDialog(true);
                } else if (status == 423) {
                    loginStateStore.updateContentLockoutDialog(
                        `คุณพยายามเข้าสู่ระบบผิดเกิน ${loginFailedXax} ครั้ง บัญชีของคุณถูกล็อกชั่วคราว กรุณาติดต่อผู้ดูแลระบบหรือรอ ${lockoutMinutes} นาทีเพื่อเข้าสู่ระบบใหม่`
                    );
                    loginStateStore.updateIsOpenLockoutDialog(true);
                } else if (status == 403 || status == 422) {
                    loginStateStore.updateContentLoginFailedDialog('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
                    loginStateStore.updateIsOpenLoginFailedDialog(true);
                } else {
                    loginStateStore.updateContentLoginFailedDialog('เซิร์ฟเวอร์ไม่สามารถใช้งานได้ในขณะนี้ กรุณาลองใหม่อีกครั้งภายหลัง');
                    loginStateStore.updateIsOpenLoginFailedDialog(true);
                }
                return;
            }
            const jwtToken = resData?.jwt_token;
            setSession(jwtToken);
            me();
        } catch (error) {
            console.error('error:', error.response?.data || error.message);
        }
    };

    const register = async (email, password, firstName, lastName) => {
        // todo: this flow need to be recode as it not verified
        const id = chance.bb_pin();
        const response = await axios.post('/api/account/register', {
            id,
            email,
            password,
            firstName,
            lastName
        });
        let users = response.data;

        if (window.localStorage.getItem('users') !== undefined && window.localStorage.getItem('users') !== null) {
            const localUsers = window.localStorage.getItem('users');
            users = [
                ...JSON.parse(localUsers),
                {
                    id,
                    email,
                    password,
                    name: `${firstName} ${lastName}`
                }
            ];
        }

        window.localStorage.setItem('users', JSON.stringify(users));
    };

    const logout = () => {
        setSession(null);
        dispatch({ type: LOGOUT });
    };

    const setUser = (user) => {
        dispatch({
            type: LOGIN,
            payload: {
                isLoggedIn: true,
                user: user
            }
        });
    };

    const resetPassword = async (email) => {
        console.log(email);
    };

    const updateProfile = () => {};

    if (state.isInitialized !== undefined && !state.isInitialized) {
        return <Loader />;
    }

    return (
        <JWTContext.Provider value={{ ...state, login, logout, setUser, register, resetPassword, updateProfile }}>
            {children}
        </JWTContext.Provider>
    );
};

JWTProvider.propTypes = {
    children: PropTypes.node
};

export default JWTContext;
