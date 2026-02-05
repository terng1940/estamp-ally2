// This is example of menu item without group for horizontal layout. There will be no children.

// assets
import { IconLayoutDashboard } from '@tabler/icons-react';
import RoutePaths from 'routes/routePaths';

// ==============================|| MENU ITEMS - SAMPLE PAGE ||============================== //

const icons = {
    IconLayoutDashboard
};
const overviewMenu = {
    id: 'overview',
    title: 'ภาพรวม',
    icon: icons.IconLayoutDashboard,
    type: 'group',
    url: RoutePaths.overview,
    disabled: true
    
};

export default overviewMenu;
