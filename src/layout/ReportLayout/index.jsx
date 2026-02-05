import React from 'react';
import { Outlet } from 'react-router-dom';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';

import ReportHeader from './ReportHeader';
import ReportContentStyled from './ReportContentStyled';

const ReportLayout = () => {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                minHeight: '100vh',
                width: '100%',
                overflowX: 'hidden' // กัน scroll ด้านล่าง
            }}
        >
            {/* 🔹 Header */}
            <AppBar
                position="fixed"
                color="inherit"
                elevation={0}
                sx={{
                    bgcolor: '#ffffff',
                    borderBottom: '1px solid #E0E0E0',
                    zIndex: (theme) => theme.zIndex.drawer + 1
                }}
            >
                <Toolbar sx={{ px: 3, py: 1.5 }}>
                    <ReportHeader />
                </Toolbar>
            </AppBar>

            {/* 🔹 Main Content แบบเต็มจอ */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    width: '100%',
                    height: '100%',
                    bgcolor: '#F8FAFC',
                    pt: '80px', // เผื่อให้ Header สูงประมาณ 64–80px
                    px: 0,
                    mx: 0
                }}
            >
                <Outlet />
            </Box>
        </Box>
    );
};

export default ReportLayout;
