import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useStores } from 'contexts/StoreContext';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import ImageDialog from 'views/components/dialog/ImageDialog';
import GradientCircularProgressDialog from 'views/components/dialog/GradientCircularProgressDialog';
import WarningDialog from 'views/components/dialog/WarningDialog';
import { getParkCode } from 'utils/crypto';
import { ParkPaymentDto } from 'dto/transaction-overview/parkPaymentDto';
import { MembershipPaymentReportDto } from 'dto/report/MemshipPaymentReportDto';
import RevenueCard from 'ui-component/cards/RevenueCard';
import { IconPercentage, IconCash, IconQrcode, IconCoins } from '@tabler/icons-react';

import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
dayjs.extend(duration);

import StartDateTimePicker from 'views/components/datet-time-picker/startDateTimepicker';
import EndDateTimePicker from 'views/components/datet-time-picker/endDateTimepicker';

import { DataGrid } from '@mui/x-data-grid';

import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import ListEmpty from 'views/components/empty/ListEmpty';
import { useDateTimeRange } from 'hooks/useDateTimeRange';

const MemberShipPaymentReport = () => {
    const icons = {
        IconPercentage: IconPercentage,
        IconCash: IconCash,
        IconQrcode: IconQrcode,
        IconCoins: IconCoins
    };
    const {
        membershipPaymentReportCSVApiStore,
        membershipPaymentReportApiStore,
        membershipPaymentReportStateStore,
        overviewMonthlyPaymentApiStore
    } = useStores();
    const { isOpenImageDialog, isOpenWarningDialog, titleWarningDialog, contentWarningDialog, srcImageDialog } =
        membershipPaymentReportStateStore;

    const [rows, setRows] = useState([]);
    const [rowCount, setRowCount] = useState(0);
    const { startDate, setStartDate, endDate, setEndDate } = useDateTimeRange();
    const [paginationModel, setPaginationModel] = useState({
        page: 0,
        pageSize: 10
    });
    const [isPageLoading, setIsPageLoading] = useState(false);

    const { isLoading: isLoadingParkPayment } = membershipPaymentReportApiStore;
    const isLoading = isLoadingParkPayment;
    const hasData = rows && rows.length > 0;
    const [overviewState, setOverviewState] = useState([]);

    const handlePaginationModelChange = (model) => {
        setPaginationModel((prev) => (model.pageSize !== prev.pageSize ? { page: 0, pageSize: model.pageSize } : model));
    };

    useEffect(() => {
        setPaginationModel((prev) => ({ ...prev, page: 0 }));
    }, [startDate, endDate]);

    const handleChangePageSize = (size) => {
        setIsPageLoading(true);
        setPaginationModel(() => ({ page: 0, pageSize: size }));
    };
    const [paymentType, setPaymentType] = useState('ALL');

    const PAYMENT_TYPES = [
        { code: 'ALL', label: 'ทั้งหมด' },
        { code: 'CASH', label: 'เงินสด' },
        { code: 'PROMPTPAY', label: 'พร้อมเพย์' },
        { code: 'CREDIT_CARD', label: 'บัตรเครดิต' }
    ];

    const fmtdatetime = (value) => (value ? dayjs(value).format('DD/MM/YYYY HH:mm:ss น.') : '-');

    const columns = useMemo(
        () => [
            { field: 'transaction_ref', headerName: 'เลขอ้างอิง', flex: 1, minWidth: 140, headerClassName: 'super-app-theme--header' },
            {
                field: 'order',
                headerClassName: 'super-app-theme--header',
                headerName: 'รหัสบัตร',
                flex: 1,
                minWidth: 180,
                valueGetter: (params) => {
                    return params.customer.card_id ?? '-';
                }
            },
            {
                field: 'payment_master',
                headerClassName: 'super-app-theme--header',
                headerName: 'ช่องทางชำระ',
                flex: 1,
                minWidth: 180,
                valueGetter: (params) => {
                    return params.name_th ?? '-';
                }
            },
            {
                field: 'paid_datetime',
                headerClassName: 'super-app-theme--header',
                headerName: 'เวลาชำระเงิน',
                flex: 1,
                minWidth: 180,
                valueFormatter: (value) => fmtdatetime(value)
            },
            {
                field: 'amount_paid',
                headerClassName: 'super-app-theme--header',
                headerName: 'ยอดชำระ',
                type: 'number',
                align: 'right',
                headerAlign: 'right',
                flex: 1,
                minWidth: 180,
                valueFormatter: (value) => {
                    if (value === null || value === undefined || value === '') return '-';
                    const n = Number(value);
                    if (Number.isNaN(n)) return '-';
                    return new Intl.NumberFormat('th-TH', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    }).format(n);
                },
                sortComparator: (v1, v2) => Number(v1 ?? 0) - Number(v2 ?? 0)
            }
        ],
        []
    );

    const fetchMembershipPayment = useCallback(async () => {
        setIsPageLoading(true);
        try {
            const parkCode = getParkCode();
            const startDateTimeStr = startDate ? startDate.format('YYYY-MM-DDTHH:mm:ss') : null;
            const endDateTimeStr = endDate ? endDate.format('YYYY-MM-DDTHH:mm:ss') : null;

            const offset = paginationModel.page * paginationModel.pageSize;
            const limit = paginationModel.pageSize;

            const body = new ParkPaymentDto({
                parkCode,
                paymentTypeCode: paymentType,
                filterKey: '',
                filterValue: '',
                offset,
                limit,
                startDateTime: startDateTimeStr,
                endDateTime: endDateTimeStr
            });

            const result = await membershipPaymentReportApiStore.handleMembershipPaymentReportApiStore(body);
            if (result.error) return;

            const resData = result.response?.data ?? {};
            setRows(resData.items ?? []);
            setRowCount(resData.total ?? 0);
        } finally {
            setIsPageLoading(false);
        }
    }, [startDate, endDate, paginationModel.page, paginationModel.pageSize, paymentType, membershipPaymentReportApiStore]);

    const handleDownloadCSV = async () => {
        const parkCode = getParkCode();
        const startDateTimeStr = startDate ? startDate.format('YYYY-MM-DDTHH:mm:ss') : null;
        const endDateTimeStr = endDate ? endDate.format('YYYY-MM-DDTHH:mm:ss') : null;

        const body = new MembershipPaymentReportDto({
            parkCode,
            paymentTypeCode: paymentType,
            startDateTime: startDateTimeStr,
            endDateTime: endDateTimeStr
        });

        const res = await membershipPaymentReportCSVApiStore.handleMembershipPaymentReportCSVApiStore(body);
        console.log('test', res.response);
        if (res?.error) {
            console.error('Download failed', res.error);
            return;
        }

        const filename = `membership_payment_report_${parkCode || 'all'}_${startDateTimeStr || 'start'}_${endDateTimeStr || 'end'}.xlsx`;

        const blob = new Blob([res.response], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    };

    const fecthOverviewMonthly = async () => {
        const parkCode = getParkCode();
        const startDateTimeStr = startDate ? startDate.format('YYYY-MM-DDTHH:mm:ss') : null;
        const endDateTimeStr = endDate ? endDate.format('YYYY-MM-DDTHH:mm:ss') : null;
        const body = new MembershipPaymentReportDto({
            parkCode,
            paymentTypeCode: paymentType,
            startDateTime: startDateTimeStr,
            endDateTime: endDateTimeStr
        });
        const result = await overviewMonthlyPaymentApiStore.handleOverviewMonthlyPaymentService(body);
        if (result?.error) {
            return;
        }

        const responseMonthly = result?.response?.data;
        setOverviewState(responseMonthly);
    };

    const closeImageDialog = () => membershipPaymentReportStateStore.updateIsOpenImageDialog(false);
    const closeWarningDialog = () => membershipPaymentReportStateStore.updateIsOpenWarningDialog(false);

    useEffect(() => {
        fetchMembershipPayment();
        fecthOverviewMonthly();
    }, [fetchMembershipPayment]);

    const totalPages = Math.max(1, Math.ceil((rowCount || 0) / (paginationModel.pageSize || 10)));

    return (
        <Box height={{ xs: '100%', md: 'calc(100vh - 128px)' }} overflow="hidden">
            <Grid display="flex" flexDirection="column" justifyContent="space-between" sx={{ height: '100%' }}>
                <Box display="flex" flexDirection="column" overflow="hidden">
                    <Box
                        sx={{
                            mb: 0,
                            mt: 1,
                            display: 'flex',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: '10px'
                        }}
                    >
                        <Box sx={{ display: 'flex', gap: '8px', flexWrap: 'wrap', flex: 1 }}>
                            <Box sx={{ width: { xs: '100%', sm: '260px' } }}>
                                <StartDateTimePicker
                                    value={startDate}
                                    onChange={setStartDate}
                                    pairedValue={endDate}
                                    maxDateTime={dayjs()}
                                />
                            </Box>
                            <Box sx={{ width: { xs: '100%', sm: '260px' } }}>
                                <EndDateTimePicker value={endDate} onChange={setEndDate} pairedValue={startDate} maxDateTime={dayjs()} />
                            </Box>
                            <Box sx={{ width: { xs: '100%', sm: '260px' } }}>
                                <FormControl fullWidth>
                                    <InputLabel id="payment-type-label">ช่องทางชำระ</InputLabel>
                                    <Select
                                        labelId="payment-type-label"
                                        id="payment-type"
                                        label="ช่องทางชำระ"
                                        value={paymentType}
                                        onChange={(e) => {
                                            setPaymentType(e.target.value);
                                            setPaginationModel((prev) => ({ ...prev, page: 0 }));
                                        }}
                                        sx={{
                                            '& .MuiInputBase-input': {
                                                backgroundColor: 'white',
                                                padding: '12.5px 14px'
                                            },
                                            '& .MuiInputBase-root': { backgroundColor: 'white' }
                                        }}
                                    >
                                        {PAYMENT_TYPES.map((opt) => (
                                            <MenuItem key={opt.code} value={opt.code}>
                                                {opt.label}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Box>

                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'stretch',
                                width: { xs: '100%', sm: 'auto' },
                                minWidth: { xs: '100%', sm: 160 },
                                flex: { xs: '1 1 100%', sm: '0 0 auto' },
                                justifyContent: { xs: 'flex-start', sm: 'flex-end' }
                            }}
                        >
                            <Button
                                variant="outlined"
                                color="primary"
                                component="span"
                                onClick={handleDownloadCSV}
                                fullWidth
                                sx={{
                                    height: { xs: 'auto', sm: 'auto' },
                                    px: 2.5,
                                    fontWeight: 'bold',
                                    backgroundColor: 'white',
                                    border: '1px solid',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                ดาวน์โหลดรายงาน
                            </Button>
                        </Box>
                    </Box>
                    <Grid container spacing={1} sx={{ marginBottom: 1, marginTop: 1 }}>
                        <Grid item xs={12} md={6}>
                            <RevenueCard
                                primary="รายการชำระเงืน"
                                secondary={`${(overviewState?.payment_total_count ?? 0).toLocaleString()} ครั้ง`}
                                color="#0e215a"
                                iconPrimary={icons.IconPercentage}
                            />
                        </Grid>
                        {/* <Grid item xs={12} md={3}>
                            <RevenueCard
                                primary="ชำระด้วยเงินสด"
                                secondary={`${overviewState} บาท`}
                                color="#0e215a"
                                iconPrimary={icons.IconCash}
                            />
                        </Grid>
                        <Grid item xs={12} md={3}>
                            <RevenueCard
                                primary="ชำระด้วย QR Code"
                                secondary={`${overviewState} บาท`}
                                color="#0e215a"
                                iconPrimary={icons.IconQrcode}
                            />
                        </Grid> */}
                        <Grid item xs={12} md={6}>
                            <RevenueCard
                                primary="ยอดชำระทั้งหมด"
                                secondary={`${(overviewState?.payment_total ?? 0).toLocaleString()} บาท`}
                                color="#0e215a"
                                iconPrimary={icons.IconCoins}
                            />
                        </Grid>
                    </Grid>
                    <Box height={{ xs: '100%', md: 'auto' }} overflow="hidden">
                        <Grid>
                            {/* ... ส่วนฟิลเตอร์ + ปุ่มดาวน์โหลดคงเดิม ... */}

                            {/* โซน DataGrid: ตัด flex/height ภายในออก ให้คอนเทนเนอร์ภายนอกเลื่อน */}
                            <Box py={1}>
                                <Paper sx={{ width: '100%', p: 1, overflow: 'visible', height: 'calc(100vh - 350px)' }}>
                                    <DataGrid
                                        rows={rows ?? []}
                                        getRowId={(r) => r.uuid || r.id || `${r.license_plate}-${r.parking_datetime_in}`}
                                        columns={columns}
                                        loading={isLoading || isPageLoading}
                                        disableRowSelectionOnClick
                                        paginationMode="server"
                                        rowCount={rowCount}
                                        paginationModel={paginationModel}
                                        onPaginationModelChange={handlePaginationModelChange}
                                        hideFooterPagination
                                        hideFooter
                                        localeText={{
                                            noRowsLabel: 'ไม่มีข้อมูล'
                                        }}
                                        autoHeight={false}
                                        sx={{
                                            '& .super-app-theme--header': { backgroundColor: '#E3F2FD !important' },
                                            '& .MuiDataGrid-columnHeaderTitle': {
                                                fontWeight: 'bold !important'
                                            }
                                        }}
                                    />
                                </Paper>
                            </Box>
                        </Grid>
                    </Box>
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
                        {/* ช่องซ้ายเว้นไว้ให้สมดุล */}
                        <Box />

                        {/* ปุ่มหน้า — อยู่กลางจริง */}
                        <Stack spacing={2} sx={{ justifySelf: 'center' }}>
                            <Pagination
                                count={totalPages}
                                page={paginationModel.page + 1} // 0-based -> 1-based
                                onChange={(_e, page) => setPaginationModel((prev) => ({ ...prev, page: page - 1 }))} // 1-based -> 0-based
                                color="primary"
                                showFirstButton
                                showLastButton
                                disabled={isLoading || isPageLoading}
                                sx={{
                                    '& .MuiPaginationItem-root.Mui-selected': { backgroundColor: '#0e215a' }
                                }}
                            />
                        </Stack>

                        {/* ตัวเลือกจำนวนแถว — ชิดขวาเหมือนเดิม */}
                        <FormControl size="small" sx={{ justifySelf: 'end' }}>
                            <InputLabel id="page-size-label">แถวต่อหน้า</InputLabel>
                            <Select
                                labelId="page-size-label"
                                label="แถวต่อหน้า"
                                value={paginationModel.pageSize}
                                onChange={(e) => handleChangePageSize(Number(e.target.value))}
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
            </Grid>

            <ImageDialog isOpen={isOpenImageDialog} url={srcImageDialog} onClose={closeImageDialog} />
            <GradientCircularProgressDialog isLoading={isLoading} />
            <WarningDialog
                isOpen={isOpenWarningDialog}
                title={titleWarningDialog}
                content={contentWarningDialog}
                onClose={closeWarningDialog}
            />
        </Box>
    );
};

export default MemberShipPaymentReport;
