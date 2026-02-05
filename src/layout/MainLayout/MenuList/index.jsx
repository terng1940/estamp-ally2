import { memo, useState, useEffect } from 'react';
import { useStores } from 'contexts/StoreContext';
// material-ui
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

// project imports
import NavItem from './NavItem';
import NavGroup from './NavGroup';
import useConfig from 'hooks/useConfig';

import menuItem from 'menu-items';
import { HORIZONTAL_MAX_ITEM, MenuOrientation } from 'config';
import { useGetMenuMaster } from 'api/menu';

// ==============================|| SIDEBAR MENU LIST ||============================== //

const MenuList = () => {
    const downMD = useMediaQuery((theme) => theme.breakpoints.down('md'));

    const { menuOrientation } = useConfig();
    const { menuMaster } = useGetMenuMaster();
    const drawerOpen = menuMaster.isDashboardDrawerOpened;
    const [filteredMenuItems, setFilteredMenuItems] = useState(menuItem.items);

    const isHorizontal = menuOrientation === MenuOrientation.HORIZONTAL && !downMD;
    const [selectedID, setSelectedID] = useState('');

    // last menu-item to show in horizontal menu bar
    const lastItem = isHorizontal ? HORIZONTAL_MAX_ITEM : null;

    let lastItemIndex = menuItem.items.length - 1;
    let remItems = [];
    let lastItemId;

    if (lastItem && lastItem < menuItem.items.length) {
        lastItemId = menuItem.items[lastItem - 1].id;
        lastItemIndex = lastItem - 1;
        remItems = menuItem.items.slice(lastItem - 1, menuItem.items.length).map((item) => ({
            title: item.title,
            elements: item.children,
            icon: item.icon,
            ...(item.url && {
                url: item.url
            })
        }));
    }

    const updateMenuDisabled = (menus, hasMembership) => {
        const menusToDisable = {
            membership: [
                'monthly-customer-info',
                'monthly-customer-infomation',
                'subscribe-monthly-membership',
                'review-registration-request',
                'pending-subscription-payments',
                'pending-payment-expired',
                'issue-tax'
            ],
            report: ['payment-report-membership-fee'],
            alwaysDisabled: ['reprint-report']
        };

        const allMenusToDisable = [...menusToDisable.membership, ...menusToDisable.report];
        const permanentlyDisabled = menusToDisable.alwaysDisabled;

        const updateSingleMenu = (menu) => {
            let shouldDisable;

            if (permanentlyDisabled.includes(menu.id)) {
                shouldDisable = true;
            } else if (allMenusToDisable.includes(menu.id)) {
                shouldDisable = !hasMembership;
            } else {
                shouldDisable = menu.disabled;
            }

            const updatedMenu = {
                ...menu,
                disabled: shouldDisable
            };

            if (menu.children) {
                updatedMenu.children = menu.children.map((child) => updateSingleMenu(child));
            }

            return updatedMenu;
        };
        return menus.map((menu) => updateSingleMenu(menu));
    };

    useEffect(() => {
        const storedParking = JSON.parse(localStorage.getItem('userAuthorization') || '{}');
        const hasMembership = storedParking.parking_master?.membership !== null;

        const updatedMenu = updateMenuDisabled(menuItem.items, hasMembership);
        setFilteredMenuItems(updatedMenu);
    }, []);

    const navItems = filteredMenuItems.map((item, index) => {
        switch (item.type) {
            case 'group':
                if (item.url && item.id !== lastItemId) {
                    return (
                        <List key={item.id}>
                            <NavItem item={item} level={1} isParents setSelectedID={() => setSelectedID('')} />
                            {!isHorizontal && index !== 0 && <Divider sx={{ py: 0.5 }} />}
                        </List>
                    );
                }
                return (
                    <NavGroup
                        key={item.id}
                        setSelectedID={setSelectedID}
                        selectedID={selectedID}
                        item={item}
                        lastItem={lastItem}
                        remItems={remItems}
                        lastItemId={lastItemId}
                        disabled={item.disabled}
                    />
                );
            default:
                return (
                    <Typography key={item.id} variant="h6" color="error" align="center">
                        Menu Items Error
                    </Typography>
                );
        }
    });

    return !isHorizontal ? <Box {...(drawerOpen && { sx: { mt: 1.5 } })}>{navItems}</Box> : <>{navItems}</>;
};

export default memo(MenuList);
