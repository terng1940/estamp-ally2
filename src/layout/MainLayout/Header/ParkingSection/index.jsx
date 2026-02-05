import { useCallback, useState, useEffect } from 'react';
import { useStores } from 'contexts/StoreContext';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import { getParkCode, getParkUuid } from 'utils/crypto';

import RoutePaths from 'routes/routePaths';

import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

const ParkingSection = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { selectParkingStateStore } = useStores();
    const { authParkingList } = selectParkingStateStore;
    const parkUuid = getParkUuid();
    const [currentParking, setCurrentParking] = useState(null);

    const handleToggle = useCallback(() => {
        localStorage.removeItem('parkCode');
        localStorage.removeItem('parkUuid');
        localStorage.removeItem('userAuthorization');
        localStorage.removeItem('permissions');
        navigate(RoutePaths.selectParking, { replace: true });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        const storedParking = JSON.parse(localStorage.getItem('userAuthorization') || '{}');

        const updatedParking = authParkingList.find((item) => item?.parking_master?.uuid === parkUuid);

        if (updatedParking) {
            setCurrentParking(updatedParking);
            localStorage.setItem('userAuthorization', JSON.stringify(updatedParking));
        } else if (storedParking?.parking_master?.uuid === parkUuid) {
            setCurrentParking(storedParking);
        }
    }, [authParkingList, parkUuid]);

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    flex: 1,
                    minWidth: 0
                }}
            >
                <Typography
                    sx={{
                        whiteSpace: { xs: 'nowrap', md: 'normal' },
                        overflow: { xs: 'hidden', md: 'visible' },
                        textOverflow: { xs: 'ellipsis', md: 'clip' },
                        width: '100%'
                    }}
                >
                    {currentParking?.parking_master?.park_name_th}
                </Typography>
            </Box>
            <Box
                sx={{
                    flexShrink: 0,
                    ml: { xs: 1, md: 2 }
                }}
            >
                <Tooltip title={'เปลี่ยนลานจอด'}>
                    <Avatar
                        variant="rounded"
                        sx={{
                            ...theme.typography.commonAvatar,
                            ...theme.typography.mediumAvatar,
                            width: 'auto',
                            border: '1px solid',
                            padding: 1,
                            backgroundColor: 'unset',
                            transition: 'all .2s ease-in-out',
                            '&[aria-controls="menu-list-grow"],&:hover': {
                                borderColor: 'primary.main',
                                bgcolor: 'primary.main',
                                color: 'primary.light'
                            }
                        }}
                        aria-haspopup="true"
                        onClick={handleToggle}
                        color="inherit"
                    >
                        <Typography variant="button">เปลี่ยนลานจอด</Typography>
                    </Avatar>
                </Tooltip>
            </Box>
        </Box>
    );
};

export default ParkingSection;
