import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { useStores } from 'contexts/StoreContext';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
dayjs.extend(duration);

import StartDateTimePicker from 'views/components/datet-time-picker/startDateTimepicker';
import EndDateTimePicker from 'views/components/datet-time-picker/endDateTimepicker';

import { ReportPR05Dto } from 'dto/pr05-report/ReportPR05Dto';
import { PR05TransactionAllDto } from 'dto/pr05-report/PR05TransactionAllDto';
import { DataGrid } from '@mui/x-data-grid';

import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import ListEmpty from 'views/components/empty/ListEmpty';
import { useDateTimeRange } from 'hooks/useDateTimeRange';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

const EXCEL_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

const ReportPR05 = () => {
    const { getReportPR05ApiStore, reportPR05ApiStore } = useStores();

    const [rows, setRows] = useState([]);
    const [rowCount, setRowCount] = useState(0);
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 });
    const [isPageLoading, setIsPageLoading] = useState(false);
    const { startDate, setStartDate, endDate, setEndDate } = useDateTimeRange();
    const [isDownloading, setIsDownloading] = useState(false);

    const { isLoading: isLoadingParkInfo } = getReportPR05ApiStore;
    const isLoading = isLoadingParkInfo;

    const hasData = rows && rows.length > 0;

    const [paymentType, setPaymentType] = useState('ALL');
    const PAYMENT_TYPES = [
        { code: 'ALL', label: 'ทั้งหมด' },
        { code: 'CASH', label: 'เงินสด' },
        { code: 'PROMPTPAY', label: 'พร้อมเพย์' }
    ];

    const PAYMENT_TYPES_LABELS = {
        1: 'เงินสด',
        3: 'พร้อมเพย์'
    };

    const [customerType, setCustomerType] = useState('ALL');
    const CUSTOMER_TYPES = [
        { code: 'ALL', label: 'ทั้งหมด' },
        { code: 'EMPLOYEE', label: 'พนักงาน' },
        { code: 'VISITOR', label: 'ลูกค้าทั่วไป' },
        { code: 'MEMBER', label: 'สมาชิก' }
    ];

    const CUSTOMER_TYPE_LABELS = {
        Employee: 'พนักงาน',
        Visitor: 'ลูกค้าทั่วไป',
        Member: 'สมาชิก'
    };

    const safeValue = (val, formatter) => {
        if (val === null || val === undefined || val === '') return '-';
        return formatter ? formatter(val) : val;
    };

    const fmtIn = (value) => safeValue(value, (v) => dayjs(v).format('DD/MM/YYYY HH:mm:ss น.'));
    const fmtOut = (value) => safeValue(value, (v) => dayjs(v).format('DD/MM/YYYY HH:mm:ss น.'));

    const formatNumber = (v) => Number(v).toLocaleString('th-TH');

    const columns = useMemo(
        () => [
            {
                field: 'parking_code',
                headerName: 'รหัสสถานี',
                flex: 1,
                minWidth: 100,
                headerClassName: 'super-app-theme--header',
                valueGetter: (_v, row) => safeValue(row?.parking_code)
            },
            {
                field: 'ordernumber',
                headerName: 'เลขอ้างอิง',
                flex: 1,
                minWidth: 180,
                headerClassName: 'super-app-theme--header',
                valueGetter: (_v, row) => safeValue(row?.ordernumber)
            },
            {
                field: 'grand_total',
                headerName: 'ค่าบริการจอดรถ',
                flex: 1,
                minWidth: 100,
                headerClassName: 'super-app-theme--header',
                valueGetter: (_v, row) => safeValue(row?.grand_total, formatNumber)
            },
            {
                field: 'payment_name',
                headerName: 'ประเภทการชำระ',
                flex: 1,
                minWidth: 180,
                headerClassName: 'super-app-theme--header',
                valueGetter: (_v, row) => safeValue(PAYMENT_TYPES_LABELS[row?.payment_name])
            },
            {
                field: 'license_plate',
                headerName: 'เลขทะเบียน',
                flex: 1,
                minWidth: 140,
                headerClassName: 'super-app-theme--header',
                valueGetter: (_v, row) => safeValue(row?.license_plate)
            },
            {
                field: 'estamp',
                headerName: 'บันทึกส่วนลด',
                flex: 1,
                minWidth: 140,
                headerClassName: 'super-app-theme--header',
                valueGetter: (_v, row) => {
                    const val = row?.estamp;
                    if (val == '0') return 'ยังไม่มีส่วนลด';
                    if (val == '1') return 'มีส่วนลด';
                    return safeValue(val);
                }
            },
            {
                field: 'time_in',
                headerName: 'เวลาเข้า',
                flex: 1.2,
                minWidth: 180,
                headerClassName: 'super-app-theme--header',
                valueGetter: (_v, row) => fmtIn(row?.time_in)
            },
            {
                field: 'time_out',
                headerName: 'เวลาออก',
                flex: 1.2,
                minWidth: 180,
                headerClassName: 'super-app-theme--header',
                valueGetter: (_v, row) => fmtOut(row?.time_out)
            },
            {
                field: 'duration',
                headerName: 'เวลาจอด',
                flex: 1,
                minWidth: 150,
                headerClassName: 'super-app-theme--header',
                sortable: false,
                valueGetter: (_v, row) => {
                    const inDt = row?.time_in;
                    if (!inDt) return '-';
                    const end = row?.time_out ? dayjs(row.time_out) : dayjs();
                    const diff = dayjs.duration(end.diff(dayjs(inDt)));
                    const d = diff.days();
                    const hh = String(diff.hours()).padStart(2, '0');
                    const mm = String(diff.minutes()).padStart(2, '0');
                    return d > 0 ? `${d} วัน ${hh}:${mm} น.` : `${hh}:${mm} น.`;
                }
            },
            {
                field: 'custtype',
                headerName: 'ประเภทลูกค้า',
                flex: 1,
                minWidth: 140,
                headerClassName: 'super-app-theme--header',
                valueGetter: (_v, row) => safeValue(CUSTOMER_TYPE_LABELS[row?.custtype])
            }
        ],
        []
    );

    const handleChangePageSize = (size) => {
        setIsPageLoading(true);
        setPaginationModel(() => ({ page: 0, pageSize: size }));
    };

    const fetchParkInfo = useCallback(async () => {
        setIsPageLoading(true);
        try {
            const startDateTimeStr = startDate ? startDate.format('YYYY-MM-DDTHH:mm:ss') : null;
            const endDateTimeStr = endDate ? endDate.format('YYYY-MM-DDTHH:mm:ss') : null;

            const offset = paginationModel.page * paginationModel.pageSize;
            const limit = paginationModel.pageSize;

            const body = new PR05TransactionAllDto({
                customerTypeCode: customerType,
                paymentTypeCode: paymentType,
                offset,
                limit,
                startDateTime: startDateTimeStr,
                endDateTime: endDateTimeStr
            });

            const result = await getReportPR05ApiStore.handleGetReportPR05Service(body);
            if (result?.error) return;

            const resData = result.response?.data ?? {};
            setRows(resData.items ?? []);
            setRowCount(resData.total ?? 0);
        } finally {
            setIsPageLoading(false);
        }
    }, [startDate, endDate, paginationModel.page, paginationModel.pageSize, customerType, paymentType, getReportPR05ApiStore]);

    useEffect(() => {
        fetchParkInfo();
    }, [fetchParkInfo]);

    const handlePaginationModelChange = (model) => {
        setPaginationModel((prev) => (model.pageSize !== prev.pageSize ? { page: 0, pageSize: model.pageSize } : model));
    };

    useEffect(() => {
        setPaginationModel((prev) => ({ ...prev, page: 0 }));
    }, [startDate, endDate]);

    const handleDownloadCSV = async () => {
        if (isDownloading) return;

        setIsDownloading(true);

        try {
            const startDateTimeStr = startDate ? startDate.format('YYYY-MM-DDTHH:mm:ss') : null;
            const endDateTimeStr = endDate ? endDate.format('YYYY-MM-DDTHH:mm:ss') : null;

            const body = new ReportPR05Dto({
                customerTypeCode: customerType,
                paymentTypeCode: paymentType,
                startDateTime: startDateTimeStr,
                endDateTime: endDateTimeStr
            });

            const res = await reportPR05ApiStore.handleExportReportPR05Service(body);
            if (res?.error) {
                console.error('Download failed', res.error);
                return;
            }

            const blob = res.response instanceof Blob ? res.response : new Blob([res.response], { type: EXCEL_MIME });

            const filename = `ReportPR05_${customerType || 'allCust'}_${paymentType || 'allPay'}_${startDateTimeStr || 'start'}_${endDateTimeStr || 'end'}.csv`;

            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
        } catch (err) {
            console.error('Error while downloading:', err);
        } finally {
            setIsDownloading(false);
        }
    };

    const totalPages = Math.max(1, Math.ceil((rowCount || 0) / (paginationModel.pageSize || 10)));

    return (
        <Box
            sx={{
                width: '100%',
                minHeight: 'calc(100vh - 128px)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                px: 4,
                py: 2
            }}
        >
            <Box
                height={{ xs: '100%', md: 'calc(100vh - 128px)' }}
                sx={{
                    width: '100%',
                    maxWidth: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                }}
                overflow="hidden"
            >
                <Grid display="flex" flexDirection="column" justifyContent="space-between" sx={{ height: '100%' }}>
                    <Box display="flex" flexDirection="column" overflow="hidden">
                        <Box sx={{ mb: 0, mt: 1, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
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
                                    <EndDateTimePicker
                                        value={endDate}
                                        onChange={setEndDate}
                                        pairedValue={startDate}
                                        maxDateTime={dayjs()}
                                    />
                                </Box>
                                <Box sx={{ width: { xs: '100%', sm: '260px' } }}>
                                    <FormControl fullWidth>
                                        <InputLabel id="customer-type-label">ประเภทลูกค้า</InputLabel>
                                        <Select
                                            labelId="customer-type-label"
                                            id="customer-type"
                                            label="ประเภทลูกค้า"
                                            value={customerType}
                                            onChange={(e) => {
                                                setCustomerType(e.target.value);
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
                                            {CUSTOMER_TYPES.map((opt) => (
                                                <MenuItem key={opt.code} value={opt.code}>
                                                    {opt.label}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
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
                                    disabled={isDownloading}
                                    sx={{
                                        height: { xs: 'auto', sm: 'auto' },
                                        px: 2.5,
                                        fontWeight: 'bold',
                                        backgroundColor: 'white',
                                        border: '1px solid',
                                        whiteSpace: 'nowrap'
                                    }}
                                >
                                    {isDownloading ? 'กำลังดาวน์โหลด...' : 'ดาวน์โหลดรายงาน'}
                                </Button>
                            </Box>
                        </Box>

                        <Box height={{ xs: '100%', md: 'auto' }} overflow="hidden">
                            <Grid>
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
                                            autoHeight={false}
                                            hideFooter
                                            localeText={{
                                                noRowsLabel: 'ไม่มีข้อมูล'
                                            }}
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
                                display: 'grid',
                                gridTemplateColumns: '1fr auto 1fr',
                                alignItems: 'center'
                            }}
                        >
                            <Box /> {/* กล่องซ้าย เว้นพื้นที่ให้ pagination อยู่ตรงกลาง */}
                            <Stack spacing={2} sx={{ justifySelf: 'center' }}>
                                <Pagination
                                    count={totalPages}
                                    page={paginationModel.page + 1}
                                    onChange={(_e, page) => setPaginationModel((prev) => ({ ...prev, page: page - 1 }))}
                                    color="primary"
                                    showFirstButton
                                    showLastButton
                                    disabled={isLoading || isPageLoading}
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
            </Box>
        </Box>
    );
};

export default ReportPR05;
