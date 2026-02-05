import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { useStores } from 'contexts/StoreContext';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
dayjs.extend(duration);

import ImageDialog from 'views/components/dialog/ImageDialog';
import GradientCircularProgressDialog from 'views/components/dialog/GradientCircularProgressDialog';
import WarningDialog from 'views/components/dialog/WarningDialog';

import StartDateTimePicker from 'views/components/datet-time-picker/startDateTimepicker';
import EndDateTimePicker from 'views/components/datet-time-picker/endDateTimepicker';

import { ExportStampTimeOutDto } from 'dto/stamp-timeout-report/ExportStampTimeOutDto';
import { StampTimeOutDto } from 'dto/stamp-timeout-report/StampTimeOutDto';
import { DataGrid } from '@mui/x-data-grid';

import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { useDateTimeRange } from 'hooks/useDateTimeRange';

const EXCEL_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

const StampTimeOutReport = () => {
    const { exportStampTimeOutCSVApiStore, stampTimeOutReportApiStore, stampTimeOutReportStateStore } = useStores();

    const [rows, setRows] = useState([]);
    const [rowCount, setRowCount] = useState(0);
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 });
    const [isPageLoading, setIsPageLoading] = useState(false);
    const { startDate, setStartDate, endDate, setEndDate } = useDateTimeRange();
    const [isDownloading, setIsDownloading] = useState(false);

    const { isOpenImageDialog, isOpenWarningDialog, titleWarningDialog, contentWarningDialog, srcImageDialog, filterLicencePlate } =
        stampTimeOutReportStateStore;
    const { isLoading: isLoadingParkInfo } = stampTimeOutReportApiStore;
    const isLoading = isLoadingParkInfo;

    const fmtOut = (value) => (value ? dayjs(value).format('DD/MM/YYYY HH:mm:ss น.') : '-');
    const hasData = rows && rows.length > 0;

    const columns = useMemo(
        () => [
            {
                field: 'park_name_th',
                headerClassName: 'super-app-theme--header',
                headerName: 'สถานี',
                flex: 1,
                minWidth: 140,
                valueGetter: (_v, row) => row?.parking?.parking_master?.park_name_th ?? '-'
            },
            {
                field: 'license_plate',
                headerName: 'ทะเบียนรถ',
                flex: 1,
                minWidth: 140,
                headerClassName: 'super-app-theme--header',
                valueGetter: (_v, row) => row?.parking?.license_plate ?? '-'
            },
            {
                field: 'updated_at',
                headerClassName: 'super-app-theme--header',
                headerName: 'เวลาออก',
                flex: 1,
                minWidth: 140,
                valueFormatter: (v) => fmtOut(v)
            },
            {
                field: 'reason',
                headerClassName: 'super-app-theme--header',
                headerName: 'เหตุผล',
                flex: 1,
                minWidth: 140,
                valueGetter: (_v, row) => row?.reason ?? '-'
            },
            {
                field: 'park_qr_code',
                headerClassName: 'super-app-theme--header',
                headerName: 'QR Code',
                flex: 1,
                minWidth: 140,
                valueGetter: (_v, row) => row?.parking?.park_qr_code ?? '-'
            },
            {
                field: 'customer_type',
                headerClassName: 'super-app-theme--header',
                headerName: 'ประเภทลูกค้า',
                flex: 1,
                minWidth: 140,
                valueGetter: (_v, row) => row?.parking?.customer_type?.name_th ?? '-'
            },
            {
                field: 'email',
                headerClassName: 'super-app-theme--header',
                headerName: 'ผู้อนุมัติ',
                flex: 1,
                minWidth: 140,
                sortable: false,
                valueGetter: (_v, row) => row?.user.email ?? '-'
            }
        ],
        []
    );

    const [customerType, setCustomerType] = useState('ALL');
    const CUSTOMER_TYPES = [
        { code: 'ALL', label: 'ทั้งหมด' },
        { code: 'EMPLOYEE', label: 'พนักงาน' },
        { code: 'VISITOR', label: 'ลูกค้าทั่วไป' },
        { code: 'MEMBER', label: 'สมาชิก' },
        { code: 'VIP', label: 'VIP' }
    ];

    const fetchStampTimeOut = useCallback(async () => {
        setIsPageLoading(true);
        try {
            const startDateTimeStr = startDate ? startDate.format('YYYY-MM-DDTHH:mm:ss') : null;
            const endDateTimeStr = endDate ? endDate.format('YYYY-MM-DDTHH:mm:ss') : null;

            const offset = paginationModel.page * paginationModel.pageSize;
            const limit = paginationModel.pageSize;

            const body = new StampTimeOutDto({
                parkCode: 'ALL',
                customerTypeCode: customerType,
                offset,
                limit,
                startDateTime: startDateTimeStr,
                endDateTime: endDateTimeStr
            });

            const result = await stampTimeOutReportApiStore.handleStampTimeOutReportService(body);
            if (result?.error) return;

            const resData = result.response?.data ?? {};
            setRows(resData.items ?? []);
            setRowCount(resData.total ?? 0);
        } finally {
            setIsPageLoading(false);
        }
    }, [startDate, endDate, paginationModel.page, paginationModel.pageSize, stampTimeOutReportApiStore, customerType]);

    useEffect(() => {
        fetchStampTimeOut();
    }, [fetchStampTimeOut]);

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

    const handleDownloadCSV = async () => {
        if (isDownloading) return;

        setIsDownloading(true);

        try {
            const startDateTimeStr = startDate ? startDate.format('YYYY-MM-DDTHH:mm:ss') : null;
            const endDateTimeStr = endDate ? endDate.format('YYYY-MM-DDTHH:mm:ss') : null;

            const body = new ExportStampTimeOutDto({
                parkCode: 'ALL',
                customerTypeCode: customerType,
                startDateTime: startDateTimeStr,
                endDateTime: endDateTimeStr
            });

            const res = await exportStampTimeOutCSVApiStore.handleExportStampTimeOutCSVApiStore(body);
            if (res?.error) {
                console.error('Download failed', res.error);
                return;
            }

            const blob = res.response instanceof Blob ? res.response : new Blob([res.response], { type: EXCEL_MIME });

            const filename = `stamp-timeout-all_${startDateTimeStr || 'start'}_${endDateTimeStr || 'end'}.xlsx`;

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

                        {/* ส่วนแสดงข้อมูล */}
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

                {/* dialogs - แสดงเสมอ */}
                <ImageDialog
                    isOpen={isOpenImageDialog}
                    url={srcImageDialog}
                    onClose={() => stampTimeOutReportStateStore.updateIsOpenImageDialog(false)}
                />
                <GradientCircularProgressDialog isLoading={isLoading} />
                <WarningDialog
                    isOpen={isOpenWarningDialog}
                    title={titleWarningDialog}
                    content={contentWarningDialog}
                    onClose={() => stampTimeOutReportStateStore.updateIsOpenWarningDialog(false)}
                />
            </Box>
        </Box>
    );
};

export default StampTimeOutReport;
