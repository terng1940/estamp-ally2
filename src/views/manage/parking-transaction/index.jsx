import React, { useEffect, useState, useMemo } from 'react';
import { useStores } from 'contexts/StoreContext';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { ConfigProvider, Table } from 'antd';
import { CaretRightOutlined } from '@ant-design/icons';

import { useTheme } from '@mui/material/styles';

import { IconArrowUpRight, IconArrowDownLeft } from '@tabler/icons-react';
import TimeToLeaveIcon from '@mui/icons-material/TimeToLeave';
import RevenueCard from 'ui-component/cards/RevenueCard';
import GradientCircularProgressDialog from 'views/components/dialog/GradientCircularProgressDialog';
import LicencePlateFilter from 'views/components/filter/LicencePlateFilter';
import { getParkCode } from 'utils/crypto';
import { TransactionAllDto } from 'dto/transaction-overview/TransactionAllDto';
import { TransactionOverviewDto } from 'dto/transaction-overview/TransactionOverviewDto';

import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
dayjs.extend(duration);

import StartDateTimePicker from '../../components/datet-time-picker/startDateTimepicker';
import EndDateTimePicker from 'views/components/datet-time-picker/endDateTimepicker';
import { observer } from 'mobx-react-lite';
import { useDateTimeRange } from 'hooks/useDateTimeRange';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import TransactionInOut from './transactionInOut';

const columns = [
    {
        title: 'เลขทะเบียน',
        dataIndex: 'license_plate',
        key: 'license_plate',
        minWidth: 180,
        flex: 1,
        valueGetter: (params) => {
            return params.license_plate ?? '-';
        }
    },
    {
        title: 'เวลาเข้า',
        dataIndex: 'parking_datetime_in',
        key: 'parking_datetime_in',
        minWidth: 180,
        flex: 1,
        sorter: (a, b) => dayjs(a.parking_datetime_in).valueOf() - dayjs(b.parking_datetime_in).valueOf(),
        valueGetter: (params) => {
            return params.parking_datetime_in ?? '-';
        },
        render: (v) => (v ? dayjs(v).format('DD/MM/YYYY HH:mm:ss น.') : '-')
    },
    {
        title: 'เวลาออก',
        dataIndex: 'parking_datetime_out',
        key: 'parking_datetime_out',
        minWidth: 180,
        flex: 1,
        sorter: (a, b) => dayjs(a.parking_datetime_out).valueOf() - dayjs(b.parking_datetime_out).valueOf(),
        valueGetter: (params) => {
            return params.parking_datetime_out ?? '-';
        },
        render: (v) => (v ? dayjs(v).format('DD/MM/YYYY HH:mm:ss น.') : 'ยังไม่ออก')
    },
    {
        title: 'เวลาจอด',
        dataIndex: 'duration',
        key: 'duration',
        minWidth: 180,
        flex: 1,
        render: (_, row) => row.duration
    },
    {
        title: 'บันทึกส่วนลด',
        dataIndex: 'estamps',
        key: 'estamps',
        minWidth: 180,
        flex: 1,
        render: (estamps) => {
            return Array.isArray(estamps) && estamps.length > 0 ? 'มีส่วนลด' : 'ยังไม่มีส่วนลด';
        }
    },
    {
        title: 'ประเภทลูกค้า',
        dataIndex: 'customer_type_name',
        key: 'customer_type_name',
        minWidth: 180,
        flex: 1,
        valueGetter: (params) => {
            return params.customer_type_name ?? '-';
        }
    }
];

const Transaction = () => {
    const theme = useTheme();
    const { transactionApiStore, transactionStateStore, transactionOverviewApiStore } = useStores();
    const { isLoading: isLoadinTransactionApi = false } = transactionApiStore;
    const { total, page, limit, isLoading: isLoadingTransactionState = false } = transactionStateStore;
    const { startDate, setStartDate, endDate, setEndDate } = useDateTimeRange();
    const [vehicleType, setVehicleType] = useState('ทั้งหมด');
    const [parkingStatus, setparkingStatus] = useState('ทั้งหมด');
    const [expandedRowKeys, setExpandedRowKeys] = useState([]);
    const [parkingTotal, setParkingTotal] = useState(0);
    const [parkingIn, setParkingIn] = useState(0);
    const [parkingOut, setParkingOut] = useState(0);
    const [plateFilter, setPlateFilter] = useState('');
    const [initialized, setInitialized] = useState(false);

    const handleExpand = (expanded, record) => {
        setExpandedRowKeys(expanded ? [record.id] : []);
    };
    const options3 = ['ทั้งหมด', 'รถยนต์', 'มอเตอร์ไซต์'];
    const options4 = ['ทั้งหมด', 'ยังไม่ออก'];

    const vehicleTypeMap = {
        ทั้งหมด: 'ALL',
        รถยนต์: 'CAR',
        มอเตอร์ไซต์: 'MOTORCYCLE'
    };

    const parkingStatusMap = {
        ทั้งหมด: '',
        ยังไม่ออก: 'STILL_PARKED'
    };

    const [rows, setRows] = useState([]);

    const fecthTransaction = async () => {
        const { offset, limit } = transactionStateStore;
        const parkCode = getParkCode();

        const startDateTimeStr = startDate?.format('YYYY-MM-DDTHH:mm:ss') ?? null;
        const endDateTimeStr = endDate?.format('YYYY-MM-DDTHH:mm:ss') ?? null;

        const body = new TransactionAllDto({
            parkCode,
            licencePlate: plateFilter || '',
            vehicleTypeCode: vehicleTypeMap[vehicleType],
            parkingStatusCode: parkingStatusMap[parkingStatus],
            offset,
            limit,
            startDateTime: startDateTimeStr,
            endDateTime: endDateTimeStr
        });

        const result = await transactionApiStore.handleTransactionApiStore(body);
        const { error, response } = result;
        if (error) {
            return;
        }
        const resData = response?.data;
        const items = resData?.items ?? [];
        transactionStateStore.updateTotal(resData?.total ?? 0);

        const datas = items.map((item) => {
            return {
                id: item?.uuid,
                license_plate: item?.license_plate,
                parking_datetime_in: item?.parking_datetime_in,
                parking_datetime_out: item?.parking_datetime_out,
                estamps: item?.estamps ?? [],
                duration: calcDuration(item.parking_datetime_in, item.parking_datetime_out),
                customer_type_name: item?.customer_type?.name_th,
                original: item
            };
        });
        setRows(datas);
    };

    const calcDuration = (inDt, outDt) => {
        if (!inDt) return '-';

        const start = dayjs(inDt);
        const end = outDt ? dayjs(outDt) : dayjs();

        const diff = dayjs.duration(end.diff(start));
        const days = diff.days();
        const hours = String(diff.hours()).padStart(2, '0');
        const minutes = String(diff.minutes()).padStart(2, '0');

        return days > 0 ? `${days} วัน ${hours}:${minutes} น.` : `${hours}:${minutes} น.`;
    };

    const fecthOverviewTransaction = async () => {
        const parkCode = getParkCode();
        const startDateTimeStr = startDate?.format('YYYY-MM-DDTHH:mm:ss') ?? null;
        const endDateTimeStr = endDate?.format('YYYY-MM-DDTHH:mm:ss') ?? null;

        const body = new TransactionOverviewDto({
            parkCode,
            startDateTime: startDateTimeStr,
            endDateTime: endDateTimeStr
        });

        const result = await transactionOverviewApiStore.handleTransactionOverviewApiStore(body);
        const { error, response } = result;
        if (error) {
            return;
        }
        setParkingTotal(response?.data?.parking_total_count ?? 0);
        setParkingIn(response?.data?.parking_in_count ?? 0);
        setParkingOut(response?.data?.parking_out_count ?? 0);
    };

    const refresh = async () => {
        await fecthTransaction();
        await fecthOverviewTransaction();
    };

    const handleSetPage = (event, value) => {
        const { limit } = transactionStateStore;
        const p = value;
        const offset = (p - 1) * limit;
        transactionStateStore.updatePage(p);
        transactionStateStore.updateOffset(offset);
        fecthTransaction();
    };

    useEffect(() => {
        if (!initialized) return;

        transactionStateStore.updateOffset(0);
        refresh();
    }, [startDate, endDate]);

    useEffect(() => {
        const run = async () => {
            transactionStateStore.clearAll();
            transactionStateStore.updateLimit(10);
            transactionStateStore.updateOffset(0);
            setRows([]);
            await refresh();
            setInitialized(true);
        };
        run();
    }, []);

    useEffect(() => {
        if (!initialized) return;

        transactionStateStore.updateOffset(0);
        refresh();
    }, [vehicleType, parkingStatus]);

    const isLoading = isLoadinTransactionApi || isLoadingTransactionState;
    const hasData = rows.length > 0;
    return (
        <Box height={{ xs: '100%', md: 'calc(100vh - 128px)' }}>
            <Grid sx={{ height: '100%' }}>
                <Box display="flex" flexDirection="column" height="100%">
                    <Grid container spacing={1} sx={{ mb: 0, mt: 0, alignItems: 'center', gap: { xs: '5px', md: '0px' } }}>
                        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="th">
                            <Grid item xs={12} md={6} lg={2} sx={{ p: 0 }}>
                                <StartDateTimePicker
                                    value={startDate}
                                    onChange={setStartDate}
                                    pairedValue={endDate}
                                    maxDateTime={dayjs()}
                                />
                            </Grid>
                            <Grid item xs={12} md={6} lg={2} sx={{ p: 0 }}>
                                <EndDateTimePicker value={endDate} onChange={setEndDate} pairedValue={startDate} maxDateTime={dayjs()} />
                            </Grid>
                        </LocalizationProvider>
                    </Grid>

                    <Grid container spacing={1} sx={{ marginBottom: 1, marginTop: 1 }}>
                        <Grid item xs={12} md={4}>
                            <RevenueCard
                                primary="จำนวนรถเข้าจองทั้งหมด"
                                secondary={`${(parkingTotal ?? 0).toLocaleString()} คัน`}
                                color={theme.palette.success.main}
                                iconPrimary={IconArrowUpRight}
                            />
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <RevenueCard
                                primary="จำนวนรถที่อยู่ในลาน"
                                secondary={`${(parkingIn ?? 0).toLocaleString()} คัน`}
                                color="primary.dark"
                                iconPrimary={TimeToLeaveIcon}
                            />
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <RevenueCard
                                primary="จำนวนรถที่ออกจากลานแล้ว"
                                secondary={`${(parkingOut ?? 0).toLocaleString()} คัน`}
                                color="orange.dark"
                                iconPrimary={IconArrowDownLeft}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={1} sx={{ mb: 2, mt: 0.5, alignItems: 'center', gap: { xs: '5px', md: '0px' } }}>
                        <Grid item xs={12} md={4} lg={2}>
                            <LicencePlateFilter
                                handleChange={(e) => setPlateFilter(e.target.value)}
                                onSearch={() => {
                                    transactionStateStore.updateOffset(0);
                                    fecthTransaction();
                                }}
                            />
                        </Grid>
                        <Grid item xs={12} md={6} lg={2} sx={{ p: 0 }}>
                            <Autocomplete
                                disableClearable
                                options={options3}
                                defaultValue="ทั้งหมด"
                                value={vehicleType}
                                onChange={(e, newValue) => {
                                    setVehicleType(newValue);
                                    transactionStateStore.updateOffset(0);
                                }}
                                renderInput={(params) => <TextField {...params} label="ประเภทพาหนะ" />}
                                sx={{
                                    '& .MuiOutlinedInput-root': { padding: '5px' },
                                    '& .MuiInputBase-input': { backgroundColor: 'white' },
                                    '& .MuiInputBase-root': { backgroundColor: 'white' }
                                }}
                            />
                        </Grid>
                        <Grid item xs={12} md={6} lg={2} sx={{ p: 0 }}>
                            <Autocomplete
                                disableClearable
                                options={options4}
                                defaultValue="ทั้งหมด"
                                value={parkingStatus}
                                onChange={(e, newValue) => {
                                    setparkingStatus(newValue);
                                    transactionStateStore.updateOffset(0);
                                }}
                                renderInput={(params) => <TextField {...params} label="สถานะการจอด" />}
                                sx={{
                                    '& .MuiOutlinedInput-root': { padding: '5px' },
                                    '& .MuiInputBase-input': { backgroundColor: 'white' },
                                    '& .MuiInputBase-root': { backgroundColor: 'white' }
                                }}
                            />
                        </Grid>
                    </Grid>

                    <Box py={0} sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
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
                                sticky
                                scroll={{ y: 'calc(100vh - 500px)' }}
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
                                    expandedRowRender: (record) => <TransactionInOut refresh={refresh} record={record} />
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
                                        transactionStateStore.updateLimit(newLimit);
                                        transactionStateStore.updateOffset(0);
                                        transactionStateStore.updatePage(1);
                                        fecthTransaction();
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

export default observer(Transaction);
