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
import { EstampReportDto } from 'dto/estamp-report/estampReportDto';
import { EstampReportCSVDto } from 'dto/report/EstampReportDto';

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

const EstampReport = () => {
    const { estampReportCSVApiStore, estampReportApiStore, estampReportStateStore } = useStores();
    const { isOpenImageDialog, isOpenWarningDialog, titleWarningDialog, contentWarningDialog, srcImageDialog } = estampReportStateStore;

    const [rows, setRows] = useState([]);
    const [rowCount, setRowCount] = useState(0);
    const { startDate, setStartDate, endDate, setEndDate } = useDateTimeRange();
    const [paginationModel, setPaginationModel] = useState({
        page: 0,
        pageSize: 10
    });
    const [isPageLoading, setIsPageLoading] = useState(false);

    const { isLoading: isLoadingParkPayment } = estampReportApiStore;
    const isLoading = isLoadingParkPayment;
    const hasData = rows && rows.length > 0;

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

    const fmtdatetime = (value) => (value ? dayjs(value).format('DD/MM/YYYY HH:mm:ss น.') : '-');

    const columns = useMemo(
        () => [
            {
                field: 'license_plate',
                headerClassName: 'super-app-theme--header',
                headerName: 'ทะเบียน',
                flex: 1.2,
                minWidth: 180,
                valueGetter: (_v, row) => row?.parking?.license_plate ?? '-'
            },
            {
                field: 'name_th',
                headerClassName: 'super-app-theme--header',
                headerName: 'ชื่อส่วนลด',
                flex: 1.2,
                minWidth: 180,
                valueGetter: (_v, row) => row?.estamp_master?.name_th ?? '-'
            },
            {
                field: 'name_des_th',
                headerClassName: 'super-app-theme--header',
                headerName: 'รายละเอียดส่วนลด',
                flex: 1.2,
                minWidth: 180,
                valueGetter: (_v, row) => row?.estamp_master?.name_des_th ?? '-'
            },
            // {
            //     field: 'parking_datetime_in',
            //     headerClassName: 'super-app-theme--header',
            //     headerName: 'เวลาเข้า',
            //     flex: 1,
            //     minWidth: 180,
            //     valueGetter: (_v, row) => row?.parking?.parking_datetime_in ?? '-',
            //     valueFormatter: (value) => fmtdatetime(value)
            // },
            // {
            //     field: 'parking_datetime_out',
            //     headerClassName: 'super-app-theme--header',
            //     headerName: 'เวลาออก',
            //     flex: 1,
            //     minWidth: 180,
            //     valueGetter: (_v, row) => row?.parking?.parking_datetime_out ?? '-',
            //     valueFormatter: (value) => fmtdatetime(value)
            // },
            {
                field: 'estamp_type_code',
                headerClassName: 'super-app-theme--header',
                headerName: 'ทำส่วนลด',
                flex: 1,
                minWidth: 140,
                sortable: false,
                valueGetter: (value) => (value ? 'ทำส่วนลด' : 'ยังไม่มีส่วนลด')
            },
            {
                field: 'created_at',
                headerClassName: 'super-app-theme--header',
                headerName: 'ทำส่วนลดเวลา',
                flex: 1,
                minWidth: 180,
                valueGetter: (value) => value,
                valueFormatter: (value) => fmtdatetime(value)
            }
        ],
        []
    );

    const fetchEstamp = useCallback(async () => {
        setIsPageLoading(true);
        try {
            const parkCode = getParkCode();
            const startDateTimeStr = startDate ? startDate.format('YYYY-MM-DDTHH:mm:ss') : null;
            const endDateTimeStr = endDate ? endDate.format('YYYY-MM-DDTHH:mm:ss') : null;

            const offset = paginationModel.page * paginationModel.pageSize;
            const limit = paginationModel.pageSize;

            const body = new EstampReportDto({
                parkCode,
                offset,
                limit,
                startDateTime: startDateTimeStr,
                endDateTime: endDateTimeStr
            });

            const result = await estampReportApiStore.handleEstampReportApiStore(body);
            if (result.error) return;

            const resData = result.response?.data ?? {};
            setRows(resData.items ?? []);
            setRowCount(resData.total ?? 0);
        } finally {
            setIsPageLoading(false);
        }
    }, [startDate, endDate, paginationModel.page, paginationModel.pageSize, estampReportApiStore]);

    const handleDownloadCSV = async () => {
        const parkCode = getParkCode();
        const startDateTimeStr = startDate ? startDate.format('YYYY-MM-DDTHH:mm:ss') : null;
        const endDateTimeStr = endDate ? endDate.format('YYYY-MM-DDTHH:mm:ss') : null;

        const body = new EstampReportCSVDto({
            parkCode,
            startDateTime: startDateTimeStr,
            endDateTime: endDateTimeStr
        });

        const res = await estampReportCSVApiStore.handleEstampReportCSVApiStore(body);
        console.log('test', res.response);
        if (res?.error) {
            console.error('Download failed', res.error);
            return;
        }

        const filename = `estamp_report_${parkCode || 'all'}_${startDateTimeStr || 'start'}_${endDateTimeStr || 'end'}.xlsx`;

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

    const closeImageDialog = () => estampReportStateStore.updateIsOpenImageDialog(false);
    const closeWarningDialog = () => estampReportStateStore.updateIsOpenWarningDialog(false);

    useEffect(() => {
        fetchEstamp();
    }, [fetchEstamp]);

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

                    <Box height={{ xs: '100%', md: 'auto' }} overflow="auto">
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

export default EstampReport;
