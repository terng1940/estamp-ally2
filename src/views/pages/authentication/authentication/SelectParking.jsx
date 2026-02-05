import React, { useEffect } from 'react';
import axios from 'utils/axios';
import { useNavigate } from 'react-router-dom';
import styles from './SelectParking.module.scss';
import AuthWrapper1 from '../AuthWrapper1';
import RoutePaths from 'routes/routePaths';
import { setParkingMaster, getPermissions } from 'utils/crypto';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import List from '@mui/material/List';
import Grid from '@mui/material/Grid';
import ListItemButton from '@mui/material/ListItemButton';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import ReportCard from 'views/components/card/reportCard';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import AnalyticsOutlinedIcon from '@mui/icons-material/AnalyticsOutlined';
import TimelineOutlinedIcon from '@mui/icons-material/TimelineOutlined';

import { UserMeRequestDto } from 'dto/user-me/UserMeRequestDto';
import ApiPaths from 'utils/constants/apiPaths';
import { useStores } from 'contexts/StoreContext';
import { observer } from 'mobx-react-lite';
import useAuth from 'hooks/useAuth';
import PermissionGuard from 'views/components/permission/PermissionGuard';
import { Permissions } from 'utils/enums/permission';

const SelectParking = () => {
    const navigate = useNavigate();
    const { setUser, logout } = useAuth();
    const { authParkingApiStore, selectParkingStateStore, pendingDocumentReviewStateStore } = useStores();
    const { authParkingList } = selectParkingStateStore;

    const permissions = getPermissions() || [];
    const [loading, setLoading] = React.useState(false);

    const fetchMe = async (parkCode, parkUuid) => {
        const body = new UserMeRequestDto({ parkCode });
        const response = await axios.get(ApiPaths.me, { params: body.toJSON() });
        const { status, data } = response;
        if (status !== 200) {
            logout();
            return;
        }
        const resData = data?.data;
        setParkingMaster(parkCode, parkUuid);
        setUser(resData);
    };

    const fetchAuthParking = async () => {
        setLoading(true);
        const result = await authParkingApiStore.handleAuthParkingService();
        const { error, response } = result;

        if (!error) {
            const resData = response?.data;
            selectParkingStateStore.updateAuthParkingList(resData ?? []);
        }

        setLoading(false);
    };

    const handleOpenParking = async (event, parkCode, parkUuid) => {
        setLoading(true);

        await fetchMe(parkCode, parkUuid);
        pendingDocumentReviewStateStore.clearAll();
        navigate(RoutePaths.manageParkingTransaction, { replace: true });

        setLoading(false);
    };

    useEffect(() => {
        fetchAuthParking();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <AuthWrapper1>
            <Box
                className={styles.containerWrapper}
                sx={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    mt: 2
                }}
            >
                <PermissionGuard
                    allowedPermission={Permissions.PAGE_ADMIN_MENU}
                    userPermissions={permissions}
                    child={
                        <Box
                            sx={{
                                width: '70%',
                                mx: 'auto',
                                padding: 4
                            }}
                        >
                            <Grid container spacing={3} alignItems="stretch">
                                {[
                                    {
                                        code: 'PR05',
                                        description: 'คลิกเพื่อเข้าสู่รายงาน',
                                        color: '#003049',
                                        icon: AssignmentOutlinedIcon,
                                        route: RoutePaths.reportPR05,
                                        reportType: 'รายงานการใช้งาน'
                                    },
                                    {
                                        code: 'ตารางจำนวนรถ',
                                        description: 'คลิกเพื่อเข้าสู่รายงาน',
                                        color: '#004266',
                                        icon: AnalyticsOutlinedIcon,
                                        route: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTq4V3elW07P8CaazHJAte1R3bIgGn11a9aC_fRycpfkeBKqVgj3ZC3XqFM5D7ah-JcAmbnDCQ7JNIN/pubhtml?gid=1861805366&single=true',
                                        reportType: 'Looker',
                                        target: '_blank'
                                    },
                                    {
                                        code: 'รายงานการนำรถออก',
                                        description: 'คลิกเพื่อเข้าสู่รายงาน',
                                        color: '#003049',
                                        icon: AssignmentOutlinedIcon,
                                        route: RoutePaths.stampTimeOutReport,
                                        reportType: 'ระบบรายงาน การนำรถออก'
                                    }
                                    // {
                                    //     code: 'PR07',
                                    //     title: 'ระบบรายงาน PR07',
                                    //     description: 'ดูแนวโน้มและสถิติการจอดรถ',
                                    //     color: '#005577',
                                    //     icon: TimelineOutlinedIcon,
                                    //     route: RoutePaths.reportPR05,
                                    //     reportType: 'PR07'
                                    // },
                                    // {
                                    //     code: 'PR08',
                                    //     title: 'ระบบรายงาน PR08',
                                    //     description: 'รายงานสรุปข้อมูลทั้งหมด',
                                    //     color: '#006688',
                                    //     icon: AnalyticsOutlinedIcon,
                                    //     route: RoutePaths.reportPR05,
                                    //     reportType: 'PR08'
                                    // }
                                ].map((report, index) => (
                                    <Grid item xs={12} sm={6} md={3} key={index}>
                                        {/* ✅ md={3} = 12 / 3 = แถวละ 4 บน desktop */}
                                        <ReportCard
                                            code={report.code}
                                            description={report.description}
                                            color={report.color}
                                            icon={report.icon}
                                            onClick={() =>
                                                report.target === '_blank'
                                                    ? window.open(report.route, '_blank')
                                                    : navigate(report.route, {
                                                          replace: true,
                                                          state: {
                                                              fromReport: true,
                                                              reportType: report.reportType
                                                          }
                                                      })
                                            }
                                        />
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    }
                />
                <List
                    className={styles.selectParkingList}
                    component="nav"
                    aria-label="main mailbox folders"
                    sx={{ width: '70%', padding: 4 }}
                >
                    {authParkingList.map((item, index) => {
                        const parkingMaster = item?.parking_master;
                        const userRoleMaster = item?.user_role_master;
                        const parkCode = parkingMaster?.park_code;
                        const parkUuid = parkingMaster.uuid;
                        const parkNameTh = parkingMaster?.park_name_th;
                        const roleNameTh = userRoleMaster?.name_th;

                        return (
                            <ListItemButton
                                className={styles.selectParkingItem}
                                key={index}
                                onClick={(event) => handleOpenParking(event, parkCode, parkUuid)}
                                sx={{
                                    '&:hover': { backgroundColor: '#004266' },
                                    '&.Mui-selected': {
                                        backgroundColor: '#003049',
                                        color: '#FFFFFF'
                                    }
                                }}
                            >
                                <Stack direction="column" spacing={0.5}>
                                    <Typography
                                        variant="h3"
                                        sx={{
                                            color: 'white',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis'
                                        }}
                                    >
                                        [{parkCode}] {parkNameTh}
                                    </Typography>
                                    <Typography variant="subtitle1" sx={{ color: 'white' }}>
                                        {roleNameTh}
                                    </Typography>
                                </Stack>
                            </ListItemButton>
                        );
                    })}
                </List>
            </Box>
            {loading && (
                <Box
                    sx={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        backgroundColor: 'rgba(0,0,0,0.3)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 9999
                    }}
                >
                    <CircularProgress />
                </Box>
            )}
        </AuthWrapper1>
    );
};

export default observer(SelectParking);
