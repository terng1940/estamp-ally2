import { useEffect, useState } from 'react';
import { useTheme } from '@mui/material/styles';
import { observer } from 'mobx-react-lite';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

import dayjs from 'dayjs';

import { CaretRightOutlined } from '@ant-design/icons';
import { useStores } from 'contexts/StoreContext';
import { PendingMonthlyCustomerInfoDto } from 'dto/monthly-docment/MonthlyDocumentRequestDto';
import { MemberOverviewDto } from 'dto/monthly-docment/MemberOverviewDto';
import { getParkCode } from 'utils/crypto';
import { getMemberRegistrationStatus, getFontColor } from 'utils/util';
import { ConfigProvider, Table } from 'antd';

import MonthlyMemberList from './MonthlyMemberList';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import RevenueCard from 'ui-component/cards/RevenueCard';
import GradientCircularProgressDialog from 'views/components/dialog/GradientCircularProgressDialog';
import LicencePlateFilterSelectType from 'views/components/filter/LicencePlateFilterSelectType';

const columns = [
    {
        title: 'ชื่อ - นามสกุล',
        dataIndex: 'fullName',
        key: 'fullName',
        sorter: (a, b) => a.fullName.localeCompare(b.fullName)
    },
    {
        title: 'จำนวนทะเบียน',
        dataIndex: 'registerCount',
        key: 'registerCount',
        sorter: (a, b) => a.registerCount - b.registerCount,
        render: (v) => `${v} คัน`
    },
    {
        title: 'ประเภทรถ',
        dataIndex: 'vehicleType',
        key: 'vehicleType'
    },
    {
        title: 'วันที่สมัคร',
        dataIndex: 'registerDate',
        key: 'registerDate',
        render: (v) => (v ? dayjs(v).format('DD/MM/YYYY HH:mm:ss น.') : '-'),
        sorter: (a, b) => dayjs(a.registerDate).valueOf() - dayjs(b.registerDate).valueOf()
    },
    {
        title: 'วันที่หมดอายุ',
        dataIndex: 'expireDate',
        key: 'expireDate',
        render: (v) => (v ? dayjs(v).format('DD/MM/YYYY') : '-'),
        sorter: (a, b) => dayjs(a.registerDate).valueOf() - dayjs(b.registerDate).valueOf()
    },
    {
        title: 'สถานะ',
        dataIndex: 'expireDate',
        key: 'status',
        align: 'end',
        render: (v, record) => {
            const status = getRenewalStatus(v, record.original?.status);
            return (
                <span
                    style={{
                        color: status.color,
                        borderRadius: '12px',
                        textAlign: 'center'
                    }}
                >
                    {status.label}
                </span>
            );
        }
    }
];

const getRenewalStatus = (expiresDate, mainStatus) => {
    if (mainStatus && mainStatus !== 'ACTIVE' && mainStatus !== 'COMPLETED') {
        const statusInfo = getMemberRegistrationStatus(mainStatus);
        if (statusInfo) {
            return {
                label: statusInfo.label,
                color: getFontColor(statusInfo.color)
            };
        }
    }

    // ถ้าเป็น Active → เช็ควันหมดอายุ
    if (!expiresDate) return { label: '-', color: 'grey' };
    const now = new Date();
    const expiry = new Date(expiresDate);
    const sevenDaysFromNow = new Date();
    sevenDaysFromNow.setDate(now.getDate() + 7);

    if (now > expiry) return { label: 'หมดอายุแล้ว', color: '#f44336' };
    if (now <= sevenDaysFromNow && sevenDaysFromNow >= expiry) return { label: 'ใกล้หมดอายุ', color: '#ff9800' };
    return { label: 'พร้อมใช้งาน', color: '#4caf50' };
};

const MonthlyCustomerInfo = () => {
    const theme = useTheme();
    const { monthlyCustomerApiStore } = useStores();
    const { monthlyCustomerStateStore } = useStores();
    const { memberOverviewApiStore } = useStores();
    const { isLoading: isLoadinMemberMonthlyApi = false } = monthlyCustomerApiStore;
    const { total, page, limit, isLoading: isLoadingMemberMonthlyState = false } = monthlyCustomerStateStore;

    const [expandedRowKeys, setExpandedRowKeys] = useState([]);
    const options3 = ['ทั้งหมด', 'รถยนต์', 'มอเตอร์ไซต์'];
    const [vehicleType, setVehicleType] = useState('ทั้งหมด');
    const [licencePlateTotal, setLicencePlateTotal] = useState(0);
    const [searchPlate, setSearchPlate] = useState('');
    const [selectedField, setSelectedField] = useState('LICENSE_PLATE');
    const [initialized, setInitialized] = useState(false);

    const handleExpand = (expanded, record) => {
        setExpandedRowKeys(expanded ? [record.id] : []);
    };

    const mapVehicleTypeToCode = (type) => {
        switch (type) {
            case 'ทั้งหมด':
                return 'ALL';
            case 'รถยนต์':
                return 'CAR';
            case 'มอเตอร์ไซต์':
                return 'MOTORCYCLE'; // <- ตรวจชื่อกับ backend อีกที
            default:
                return 'ALL';
        }
    };

    const filterKeyOptions = [
        { label: 'ทะเบียนรถ', value: 'LICENSE_PLATE' },
        { label: 'ชื่อ', value: 'CUSTOMER_NAME' },
        { label: 'รหัสบัตร', value: 'CARD_ID' }
    ];

    const [rows, setRows] = useState([]);

    const fetchMonthlyCustomerInfo = async (override = {}) => {
        const { offset, limit } = monthlyCustomerStateStore;
        const parkCode = getParkCode();
        const vehicleTypeCode = mapVehicleTypeToCode(vehicleType);
        const filterKey = override.filterKey ?? (searchPlate.trim() ? selectedField : '');
        const filterValue = override.filterValue ?? (searchPlate.trim() || '');

        const body = new PendingMonthlyCustomerInfoDto({
            parkCode,
            filterKey: filterKey,
            filterValue: filterValue,
            vehicleTypeCode: vehicleTypeCode,
            offset,
            limit
        });
        const result = await monthlyCustomerApiStore.handleMonthlyCustomerApiStore(body);
        const { error, response } = result;
        if (error) {
            return;
        }
        const resData = response?.data;
        const items = resData?.items ?? [];
        monthlyCustomerStateStore.updateTotal(resData?.total ?? 0);

        const datas = items.map((item) => {
            const registrations = (item.member_registration ?? []).filter((reg) => reg?.status !== 'DEACTIVATED');
            const customer = item.customer ?? {};
            const createAt = item.created_at ?? {};
            const firstRegis = registrations[0] ?? {};
            const vehicle = firstRegis.vehicle ?? {};
            const vehicleType = vehicle.vehicle_type ?? {};
            const lastTransaction = item.last_transaction.created_at ?? {};

            return {
                id: item.uuid,
                fullName: `${customer.first_name ?? ''} ${customer.last_name ?? ''}`.trim(),
                registerCount: registrations.length ?? 0,
                vehicleType: vehicleType.name_th ?? '-',
                registerDate: createAt ?? null,
                expireDate: item.expires_date ?? null,
                targetDate: lastTransaction,
                original: item
            };
        });
        setRows(datas);
    };

    const fetchOverViewMonthly = async () => {
        try {
            const parkCode = getParkCode();
            const body = new MemberOverviewDto({
                parkCode,
                vehicleTypeCode: 'ALL'
            });

            const result = await memberOverviewApiStore.handleMemberOverviewApiStore(body);
            setLicencePlateTotal(result?.response?.data?.license_plate_count ?? 0);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSetPage = (event, value) => {
        const { limit } = monthlyCustomerStateStore;
        const p = value;
        const offset = (p - 1) * limit;
        monthlyCustomerStateStore.updatePage(p);
        monthlyCustomerStateStore.updateOffset(offset);
        fetchMonthlyCustomerInfo();
    };

    const refresh = async () => {
        fetchMonthlyCustomerInfo();
        fetchOverViewMonthly();
    };

    const handleSearch = () => {
        monthlyCustomerStateStore.updateOffset(0);
        fetchMonthlyCustomerInfo();
    };

    const handleClear = () => {
        const defaultField = 'LICENSE_PLATE';
        const defaultValue = '';

        setSearchPlate(defaultValue);
        setSelectedField(defaultField);
        monthlyCustomerStateStore.updateOffset(0);

        fetchMonthlyCustomerInfo({
            filterKey: '',
            filterValue: ''
        });
    };

    useEffect(() => {
        const run = async () => {
            monthlyCustomerStateStore.clearAll();
            monthlyCustomerStateStore.updateLimit(10);
            monthlyCustomerStateStore.updateOffset(0);
            setRows([]);
            await refresh();
            setInitialized(true);
        };
        run();
    }, []);

    useEffect(() => {
        if (!initialized) return;

        monthlyCustomerStateStore.updateOffset(0);
        refresh();
    }, [vehicleType]);

    const isLoading = isLoadinMemberMonthlyApi || isLoadingMemberMonthlyState;
    const hasData = rows.length > 0;
    return (
        <Box height={{ xs: '100%', md: 'calc(100vh - 128px)' }}>
            <Grid sx={{ height: '100%' }}>
                <Box display="flex" flexDirection="column" height="100%">
                    <Grid container spacing={2} sx={{ pt: 1 }}>
                        <Grid item xs={12} sm={6} md={4}>
                            <Box display="flex" gap={1}>
                                <LicencePlateFilterSelectType
                                    filterOptions={filterKeyOptions}
                                    value={searchPlate}
                                    selectedField={selectedField}
                                    onChangeValue={setSearchPlate}
                                    onChangeField={setSelectedField}
                                    onSearch={handleSearch}
                                    onClear={handleClear}
                                />
                            </Box>
                        </Grid>

                        <Grid item xs={12} sm={6} md={2}>
                            <Autocomplete
                                disableClearable
                                options={options3}
                                defaultValue="ทั้งหมด"
                                value={vehicleType}
                                onChange={(e, newValue) => {
                                    setVehicleType(newValue);
                                    monthlyCustomerStateStore.updateOffset(0);
                                }}
                                renderInput={(params) => <TextField {...params} label="ประเภทพาหนะ" />}
                                sx={{
                                    '& .MuiOutlinedInput-root': { padding: '5px' },
                                    '& .MuiInputBase-input': { backgroundColor: 'white' },
                                    '& .MuiInputBase-root': { backgroundColor: 'white' }
                                }}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={1} sx={{ marginBottom: 1, marginTop: 1 }}>
                        <Grid item md={6} padding={0.7} xs={12} lg={4}>
                            <RevenueCard
                                primary="จำนวนทะเบียนลูกค้ารายเดือน"
                                secondary={`${(licencePlateTotal ?? 0).toLocaleString()} ทะเบียน`}
                                color={theme.palette.success.main}
                            />
                        </Grid>
                    </Grid>

                    <Box py={1} sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <ConfigProvider
                            theme={{
                                token: {
                                    fontFamily: ``
                                },
                                components: {
                                    Table: {
                                        headerBg: '#E3F2FD',
                                        headerBorderRadius: 0
                                    }
                                }
                            }}
                        >
                            <Table
                                rowKey="id"
                                columns={columns}
                                dataSource={rows}
                                p={0}
                                sticky
                                scroll={{ y: 'calc(100vh - 450px)' }}
                                locale={{
                                    emptyText: (
                                        <div
                                            style={{
                                                padding: '50px 0',
                                                color: '#9e9e9e'
                                            }}
                                        >
                                            ไม่มีข้อมูล
                                        </div>
                                    )
                                }}
                                expandable={{
                                    expandRowByClick: true,
                                    showExpandColumn: true,
                                    expandedRowKeys,
                                    onExpand: handleExpand,
                                    onExpandedRowsChange: setExpandedRowKeys,
                                    expandIcon: ({ expanded, onExpand, record }) => (
                                        <CaretRightOutlined
                                            onClick={(e) => onExpand(record, e)}
                                            style={{
                                                cursor: 'pointer',
                                                transition: 'transform .2s',
                                                transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)'
                                            }}
                                        />
                                    ),
                                    expandedRowRender: (record) => <MonthlyMemberList refresh={refresh} record={record} />
                                }}
                                pagination={false}
                            />
                        </ConfigProvider>
                    </Box>

                    {hasData && (
                        <Box
                            sx={{
                                pt: 2,
                                display: 'grid',
                                gridTemplateColumns: '1fr auto 1fr',
                                alignItems: 'center'
                            }}
                        >
                            <Box />
                            <Stack spacing={2} sx={{ justifySelf: 'center' }}>
                                <Pagination
                                    count={Math.ceil(total / limit)}
                                    page={page}
                                    onChange={handleSetPage}
                                    color="primary"
                                    sx={{
                                        '& .MuiPaginationItem-root.Mui-selected': { backgroundColor: '#0e215a' }
                                    }}
                                />
                            </Stack>
                            <FormControl size="small" sx={{ justifySelf: 'end' }}>
                                <InputLabel id="page-size-label">แถวต่อหน้า</InputLabel>
                                <Select
                                    labelId="page-size-label"
                                    label="แถวต่อหน้า"
                                    value={limit}
                                    onChange={(e) => {
                                        const newLimit = e.target.value;
                                        monthlyCustomerStateStore.updateLimit(newLimit);
                                        monthlyCustomerStateStore.updateOffset(0);
                                        monthlyCustomerStateStore.updatePage(1);
                                        fetchMonthlyCustomerInfo();
                                    }}
                                    sx={{ minWidth: 120 }}
                                >
                                    <MenuItem value={10}>10</MenuItem>
                                    <MenuItem value={20}>20</MenuItem>
                                    <MenuItem value={50}>50</MenuItem>
                                    <MenuItem value={100}>100</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>
                    )}
                </Box>
            </Grid>
            <GradientCircularProgressDialog isLoading={!!isLoading} />
        </Box>
    );
};

export default observer(MonthlyCustomerInfo);
