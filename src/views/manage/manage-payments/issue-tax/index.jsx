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

import dayjs from 'dayjs';

import { useStores } from 'contexts/StoreContext';
import { ParkPaymentDto } from 'dto/transaction-overview/parkPaymentDto';

import { getParkCode } from 'utils/crypto';
import { ConfigProvider, Table } from 'antd';
import { useDateTimeRange } from 'hooks/useDateTimeRange';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { CaretRightOutlined } from '@ant-design/icons';
import { useAddressForms } from 'hooks/useAddressForm';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';

import StartDateTimePicker from 'views/components/datet-time-picker/startDateTimepicker';
import EndDateTimePicker from 'views/components/datet-time-picker/endDateTimepicker';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import GradientCircularProgressDialog from 'views/components/dialog/GradientCircularProgressDialog';
import LicencePlateFilterSelectType from 'views/components/filter/LicencePlateFilterSelectType';

import GetTax from './getTax';

const columns = [
    {
        title: 'เลขอ้างอิง',
        dataIndex: 'transaction_ref',
        key: 'transaction_ref',
        minWidth: 180,
        flex: 1,
        valueGetter: (params) => {
            return params.transaction_ref ?? '-';
        }
    },
    {
        title: 'รหัสบัตร',
        dataIndex: 'card_id',
        key: 'card_id',
        minWidth: 180,
        flex: 1,
        valueGetter: (params) => {
            return params.card_id ?? '-';
        }
    },
    {
        title: 'ช่องทางชำระ',
        dataIndex: 'payment_master',
        key: 'payment_master',
        minWidth: 180,
        flex: 1,
        valueGetter: (params) => {
            return params.payment_master ?? '-';
        }
    },
    {
        title: 'เวลาชำระเงิน',
        dataIndex: 'paid_datetime',
        key: 'paid_datetime',
        minWidth: 180,
        flex: 1,
        sorter: (a, b) => dayjs(a.paid_datetime).valueOf() - dayjs(b.paid_datetime).valueOf(),
        valueGetter: (params) => {
            return params.paid_datetime ?? '-';
        },
        render: (v) => (v ? dayjs(v).format('DD/MM/YYYY HH:mm:ss น.') : '-')
    },
    {
        title: 'ยอดชำระ',
        dataIndex: 'amount_paid',
        key: 'amount_paid',
        align: 'right',
        headerAlign: 'right',
        flex: 1,
        sorter: (a, b) => Number(a.amount_paid) - Number(b.amount_paid),
        valueGetter: (params) => {
            return params.amount_paid ?? '-';
        },
        render: (v) => (v != null ? Number(v).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '-')
    }
];

const mapProvinceData = (provinces) => {
    return (provinces || []).map((province) => ({
        label: province.name_th,
        value: province.uuid,
        districts: (province.district || []).map((district) => ({
            label: district.name_th,
            value: district.uuid,
            subDistricts: (district.sub_district || []).map((sub) => ({
                label: sub.name_th,
                value: sub.uuid,
                zipCodes: sub.zip_code || []
            }))
        }))
    }));
};

const IssueTax = () => {
    const { membershipPaymentReportApiStore, membershipPaymentReportStateStore, provinceAllApiStore } = useStores();
    const { isLoading: isLoadinMembershipPaymentReportApi = false } = membershipPaymentReportApiStore;
    const { total, page, limit, isLoading: isLoadingMembershipReportState = false } = membershipPaymentReportStateStore;
    const { addressForms, getAddressFormForRow, ensureAddressFormForRow, updateAddressFormForRow, validateAddressForm } = useAddressForms();
    const { startDate, setStartDate, endDate, setEndDate } = useDateTimeRange();
    const options3 = ['ทั้งหมด', 'เงินสด', 'พร้อมเพย์', 'บัตรเครดิต'];
    const [paymentType, setPaymentType] = useState('ทั้งหมด');
    const [searchRef, setSearchRef] = useState('');
    const [selectedField, setSelectedField] = useState('TRANSACTION_REF');
    const [expandedRowKeys, setExpandedRowKeys] = useState([]);
    const [provinceOptions, setProvinceOptions] = useState([]);
    const [loadingProvinces, setLoadingProvinces] = useState(false);
    const [initialized, setInitialized] = useState(false);

    const handleExpand = (expanded, record) => {
        setExpandedRowKeys(expanded ? [record.id] : []);
    };

    const filterKeyOptions = [
        { label: 'เลขอ้างอิง', value: 'TRANSACTION_REF' },
        { label: 'รหัสบัตร', value: 'CARD_ID' }
    ];

    const paymentTypeMap = {
        ทั้งหมด: 'ALL',
        เงินสด: 'CASH',
        พร้อมเพย์: 'PROMPTPAY',
        บัตรเครดิต: 'CREDIT_CARD'
    };
    const [rows, setRows] = useState([]);

    const fecthReceiptMonthly = async (override = {}) => {
        const { offset, limit } = membershipPaymentReportStateStore;
        const parkCode = getParkCode();

        const startDateTimeStr = startDate?.format('YYYY-MM-DDTHH:mm:ss') ?? null;
        const endDateTimeStr = endDate?.format('YYYY-MM-DDTHH:mm:ss') ?? null;

        const filterKey = override.filterKey ?? (searchRef.trim() ? selectedField : '');
        const filterValue = override.filterValue ?? (searchRef.trim() || '');

        const body = new ParkPaymentDto({
            parkCode,
            paymentTypeCode: paymentTypeMap[paymentType],
            filterKey: filterKey,
            filterValue: filterValue,
            offset,
            limit,
            startDateTime: startDateTimeStr,
            endDateTime: endDateTimeStr
        });

        const result = await membershipPaymentReportApiStore.handleMembershipPaymentReportApiStore(body);
        const { error, response } = result;
        if (error) {
            return;
        }
        const resData = response?.data;
        const items = resData?.items ?? [];
        membershipPaymentReportStateStore.updateTotal(resData?.total ?? 0);

        const datas = items.map((item) => {
            return {
                id: item.uuid,
                transaction_ref: item?.transaction_ref,
                card_id: item?.order.customer.card_id,
                payment_master: item?.payment_master.name_th,
                paid_datetime: item?.paid_datetime,
                amount_paid: item?.amount_paid,
                original: item
            };
        });
        setRows(datas);
    };

    const refresh = async () => {
        await fecthReceiptMonthly();
    };

    const handleSearch = () => {
        membershipPaymentReportStateStore.updateOffset(0);
        fecthReceiptMonthly();
    };

    const handleClear = () => {
        const defaultField = 'TRANSACTION_REF';
        const defaultValue = '';

        setSearchRef(defaultValue);
        setSelectedField(defaultField);
        membershipPaymentReportStateStore.updateOffset(0);

        fecthReceiptMonthly({
            filterKey: '',
            filterValue: ''
        });
    };

    const handleSetPage = (event, value) => {
        const { limit } = membershipPaymentReportStateStore;
        const p = value;
        const offset = (p - 1) * limit;
        membershipPaymentReportStateStore.updatePage(p);
        membershipPaymentReportStateStore.updateOffset(offset);
        fecthReceiptMonthly();
    };

    useEffect(() => {
        const loadProvinces = async () => {
            setLoadingProvinces(true);
            const res = await provinceAllApiStore.handleProvinceAllService({ sort_lang: 'th' });
            if (!res.error) {
                const options = mapProvinceData(res.response.data);
                setProvinceOptions(options);
            }
            setLoadingProvinces(false);
        };

        loadProvinces();
    }, []);

    useEffect(() => {
        if (!initialized) return;

        membershipPaymentReportStateStore.updateOffset(0);
        refresh();
    }, [startDate, endDate]);

    useEffect(() => {
        const run = async () => {
            membershipPaymentReportStateStore.clearAll();
            membershipPaymentReportStateStore.updateLimit(10);
            membershipPaymentReportStateStore.updateOffset(0);
            setRows([]);
            await refresh();
            setInitialized(true);
        };
        run();
    }, []);

    useEffect(() => {
        if (!initialized) return;

        membershipPaymentReportStateStore.updateOffset(0);
        refresh();
    }, [paymentType]);

    const isLoading = isLoadinMembershipPaymentReportApi || isLoadingMembershipReportState;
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
                            <Grid item xs={12} md={6} lg={2} sx={{ p: 0 }}>
                                <Autocomplete
                                    disableClearable
                                    options={options3}
                                    defaultValue="ทั้งหมด"
                                    value={paymentType}
                                    onChange={(e, newValue) => {
                                        setPaymentType(newValue);
                                        membershipPaymentReportStateStore.updateOffset(0);
                                    }}
                                    renderInput={(params) => <TextField {...params} label="ประเภทการชำระ" />}
                                    sx={{
                                        '& .MuiOutlinedInput-root': { padding: '5px' },
                                        '& .MuiInputBase-input': { backgroundColor: 'white' },
                                        '& .MuiInputBase-root': { backgroundColor: 'white' }
                                    }}
                                />
                            </Grid>
                        </LocalizationProvider>
                    </Grid>
                    <Grid container spacing={2} sx={{ pt: 1 }}>
                        <Grid container item xs={12} spacing={2} alignItems="center">
                            <Grid item xs={12} sm={6} md={4.05}>
                                <Box display="flex" gap={1}>
                                    <LicencePlateFilterSelectType
                                        filterOptions={filterKeyOptions}
                                        value={searchRef}
                                        selectedField={selectedField}
                                        onChangeValue={setSearchRef}
                                        onChangeField={setSelectedField}
                                        onSearch={handleSearch}
                                        onClear={handleClear}
                                    />
                                </Box>
                            </Grid>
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
                                sticky
                                scroll={{ y: 'calc(100vh - 350px)' }}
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
                                    expandedRowRender: (record) => (
                                        <GetTax
                                            refresh={refresh}
                                            record={record}
                                            provinceOptions={provinceOptions}
                                            loadingProvinces={loadingProvinces}
                                            addressHook={{
                                                addressForms,
                                                getAddressFormForRow,
                                                ensureAddressFormForRow,
                                                updateAddressFormForRow,
                                                validateAddressForm
                                            }}
                                        />
                                    )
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
                                        membershipPaymentReportStateStore.updateLimit(newLimit);
                                        membershipPaymentReportStateStore.updateOffset(0);
                                        membershipPaymentReportStateStore.updatePage(1);
                                        fecthReceiptMonthly();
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
export default observer(IssueTax);
