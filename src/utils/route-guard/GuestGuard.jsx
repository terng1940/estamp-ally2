import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// project imports
import useAuth from 'hooks/useAuth';
import RoutePaths from 'routes/routePaths';

// ==============================|| GUEST GUARD ||============================== //

/**
 * Guest guard for routes having no auth required
 * @param {PropTypes.node} children children element/node
 */

const GuestGuard = ({ children }) => {
    const { isLoggedIn, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isLoggedIn) {
            const isLoginFirst = user?.is_login_first;
            const isPasswordExpired = user?.is_password_expired;
            if (isLoginFirst || isPasswordExpired) {
                navigate(RoutePaths.resetPassword, { replace: true });
            } else {
                navigate(RoutePaths.selectParking, { replace: true });
            }
        }
    }, [isLoggedIn, user, navigate]);

    return children;
};

GuestGuard.propTypes = {
    children: PropTypes.node
};

export default GuestGuard;
