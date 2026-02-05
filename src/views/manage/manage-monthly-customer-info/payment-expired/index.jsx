import { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import StartDateTimePicker from 'views/components/datet-time-picker/startDateTimepicker';
import EndDateTimePicker from 'views/components/datet-time-picker/endDateTimepicker';
import GradientCircularProgressDialog from 'views/components/dialog/GradientCircularProgressDialog';
import dayjs from 'dayjs';
import RenewPaymentExpired from './renew-payment-expired';

import { CaretRightOutlined } from '@ant-design/icons';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { useStores } from 'contexts/StoreContext';
import { PendingPaymentExpiredDto } from 'dto/pending-payment-expired/PendingPaymentExpiredDto';
import { getParkCode } from 'utils/crypto';
import { ConfigProvider, Table } from 'antd';
import { useDateTimeRange } from 'hooks/useDateTimeRange';

import 'dayjs/locale/th';
dayjs.locale('th');

const columns = [
    { title: 'ชื่อที่สมัคร', dataIndex: 'name', key: 'name', sorter: (a, b) => a.name.localeCompare(b.name) },
    { title: 'ประเภทรถ', dataIndex: 'type', key: 'type', sorter: (a, b) => a.type.localeCompare(b.type) },
    {
        title: 'วันที่สมัคร',
        dataIndex: 'registerDate',
        key: 'registerDate',
        render: (v) => (v ? dayjs(v).format('DD/MM/YYYY') : '-'),
        sorter: (a, b) => dayjs(a.registerDate).valueOf() - dayjs(b.registerDate).valueOf()
    },
    {
        title: 'วันที่หมดอายุ',
        dataIndex: 'expireDate',
        key: 'expireDate',
        render: (v) => (v ? dayjs(v).format('DD/MM/YYYY') : '-'),
        sorter: (a, b) => dayjs(a.registerDate).valueOf() - dayjs(b.registerDate).valueOf()
    }
];

const PendingPaymentExpired = () => {
    const { pendingPaymentExpiredApiStore, pendingPaymentExpiredStateStore } = useStores();
    const { isLoading: isLoadingPaymentsApi } = pendingPaymentExpiredApiStore;
    const { total, page, limit, isLoading: isLoadingPaymentsState } = pendingPaymentExpiredStateStore;
    const [initialized, setInitialized] = useState(false);

    const [expandedRowKeys, setExpandedRowKeys] = useState([]);
    const { startDate, setStartDate, endDate, setEndDate } = useDateTimeRange();
    const handleExpand = (expanded, record) => {
        setExpandedRowKeys(expanded ? [record.id] : []);
    };

    const [rows, setRows] = useState([]);

    const fetchSubscriptionPayment = async () => {
        const { offset, limit } = pendingPaymentExpiredStateStore;
        const parkCode = getParkCode();

        const startDateTimeStr = startDate?.format('YYYY-MM-DDTHH:mm:ss') ?? null;
        const endDateTimeStr = endDate?.format('YYYY-MM-DDTHH:mm:ss') ?? null;

        const body = new PendingPaymentExpiredDto({
            parkCode,
            startDate: startDateTimeStr,
            endDate: endDateTimeStr,
            offset,
            limit
        });
        const result = await pendingPaymentExpiredApiStore.handlePendingPaymentExpiredService(body);
        const { error, response } = result;
        if (error) {
            return;
        }
        const resData = response?.data;
        const items = resData?.items ?? [];
        pendingPaymentExpiredStateStore.updateTotal(resData?.total ?? 0);

        const datas = [];
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const parkingUuid = item?.parking_master?.uuid;
            const memberRegis = item?.member_registration ?? [];

            let regisItem = null;
            for (const regis of memberRegis) {
                if (regis?.status == 'WAITING_PAYMENT' || regis?.status == 'COMPLETED') {
                    regisItem = regis;
                    break;
                }
            }

            const regisDetail = regisItem?.member_registration_detail;
            const vehicleType = regisItem?.vehicle?.vehicle_type;
            const fullName = regisDetail?.first_name_th + ' ' + regisDetail?.last_name_th;
            const vehicleTypeName = vehicleType?.name_th ?? '-';
            const obj = {
                memberUuid: item.uuid,
                parkUuid: parkingUuid,
                name: fullName,
                type: vehicleTypeName,
                registerDate: item.updated_at,
                expireDate: item.expires_date
            };
            datas.push(obj);
        }
        setRows(datas);
    };

    const handleSetPage = (event, value) => {
        const { limit } = pendingPaymentExpiredStateStore;
        const p = value;
        const offset = (p - 1) * limit;
        pendingPaymentExpiredStateStore.updatePage(p);
        pendingPaymentExpiredStateStore.updateOffset(offset);
        fetchSubscriptionPayment();
    };

    const refresh = async () => {
        fetchSubscriptionPayment();
    };

    useEffect(() => {
        const run = async () => {
            pendingPaymentExpiredStateStore.clearAll();
            pendingPaymentExpiredStateStore.updateLimit(10);
            pendingPaymentExpiredStateStore.updateOffset(0);
            setRows([]);
            await refresh();
            setInitialized(true);
        };
        run();
    }, []);

    useEffect(() => {
        if (!initialized) return;

        pendingPaymentExpiredStateStore.updateOffset(0);
        refresh();
    }, [startDate, endDate]);

    const isLoading = Boolean(isLoadingPaymentsApi || isLoadingPaymentsState);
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
                                rowKey={(record) => record.memberUuid}
                                columns={columns}
                                dataSource={rows}
                                sticky
                                scroll={{ y: 'calc(100vh - 120px)' }}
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
                                    expandedRowRender: (record) => <RenewPaymentExpired refresh={refresh} record={record} />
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
                                        pendingPaymentExpiredStateStore.updateLimit(newLimit);
                                        pendingPaymentExpiredStateStore.updateOffset(0);
                                        pendingPaymentExpiredStateStore.updatePage(1);
                                        fetchSubscriptionPayment();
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
            <GradientCircularProgressDialog isLoading={isLoading} />
        </Box>
    );
};

export default observer(PendingPaymentExpired);
