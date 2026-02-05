// src/layout/ReportLayout/ReportHeader.jsx
import React, { useCallback } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import FullScreen from 'layout/MainLayout/Header/FullScreenSection';
import ProfileSection from 'layout/MainLayout/Header/ProfileSection';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';


const ReportHeader = () => {
    const navigate = useNavigate();
    const theme = useTheme();
    const location = useLocation();

    const reportType = location.state?.reportType || "ไม่พบรายงาน";

    const handleBack = useCallback(() => {
        try {
            navigate('/select-parking', { replace: true });
        } catch (e) {
            window.location.href = '/select-parking';
        }
    }, [navigate]);

    return (
        <Box
            sx={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                color: 'white'
            }}
        >
            {/* ฝั่งซ้าย */}
            <Stack direction="row" alignItems="center" spacing={2}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {reportType}
                </Typography>
            </Stack>

            {/* ฝั่งขวา */}
            <Stack direction="row" alignItems="center" spacing={2}>
                <Tooltip title={'กลับไปเมนู'}>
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
                        onClick={handleBack}
                        color="inherit"
                    >
                        <Typography variant="button">กลับไปเมนู</Typography>
                    </Avatar>
                </Tooltip>
                <FullScreen />
                <ProfileSection />
            </Stack>
        </Box>
    );
};

export default ReportHeader;
