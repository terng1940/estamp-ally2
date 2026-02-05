import PropTypes from 'prop-types';

export default function PermissionGuard({ allowedPermission, userPermissions, child }) {
    const hasPermission = Array.isArray(userPermissions) && userPermissions.includes(allowedPermission);

    return hasPermission ? child : null;
}

PermissionGuard.propTypes = {
    allowedPermission: PropTypes.string.isRequired,
    userPermissions: PropTypes.arrayOf(PropTypes.string).isRequired,
    child: PropTypes.node.isRequired
};
