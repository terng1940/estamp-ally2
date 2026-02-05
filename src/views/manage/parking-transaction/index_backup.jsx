import React, { useEffect, useState, useMemo } from 'react';
import { useStores } from 'contexts/StoreContext';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import { IconArrowUpRight, IconArrowDownLeft } from '@tabler/icons-react';
import TimeToLeaveIcon from '@mui/icons-material/TimeToLeave';
import RevenueCard from 'ui-component/cards/RevenueCard';
import ImageDialog from 'views/components/dialog/ImageDialog';
import GradientCircularProgressDialog from 'views/components/dialog/GradientCircularProgressDialog';
import WarningDialog from 'views/components/dialog/WarningDialog';
import LicencePlateFilter from 'views/components/filter/LicencePlateFilter';
import { getParkCode } from 'utils/crypto';
import { TransactionAllDto } from 'dto/transaction-overview/TransactionAllDto';
import { TransactionOverviewDto } from 'dto/transaction-overview/TransactionOverviewDto';
import { StamptimeoutDTO } from 'dto/transaction-overview/StamptimeoutDTO';
import { licencePlateDto } from 'dto/transaction-overview/licencePlateDto';
import ListEmpty from 'views/components/empty/ListEmpty';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
dayjs.extend(duration);
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import Accordion from '@mui/material/Accordion';
import { getEllipsisFileName } from 'utils/util';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import VisibilityIcon from '@mui/icons-material/Visibility';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import { alpha } from '@mui/material/styles';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import StartDateTimePicker from '../../components/datet-time-picker/startDateTimepicker';
import EndDateTimePicker from 'views/components/datet-time-picker/endDateTimepicker';
import { observer } from 'mobx-react-lite';
import { useDateTimeRange } from 'hooks/useDateTimeRange';
import Stack from '@mui/material/Stack';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import LicencePlateFilterSelectType from 'views/components/filter/LicencePlateFilterSelectType';

const Transaction = () => {
    const theme = useTheme();
    const {
        transactionApiStore,
        transactionStateStore,
        transactionOverviewApiStore,
        stampTimeoutApiStore,
        stampTimeoutStateStore,
        changeLicenceplateApiStore,
        changeLicenceplateStateStore
    } = useStores();
    const { srcImageDialog, filterLicencePlate } = transactionStateStore;

    const [allData, setAllData] = useState([]);
    const [parkingTotal, setParkingTotal] = useState(0);
    const [parkingIn, setParkingIn] = useState(0);
    const [parkingOut, setParkingOut] = useState(0);

    const { isOpenImageDialog, isOpenWarningDialog, titleWarningDialog, contentWarningDialog } = transactionStateStore;
    const { isLoading: isLoadingPendingReview } = transactionApiStore;
    const isLoading = isLoadingPendingReview;

    const [previewOpen, setPreviewOpen] = useState(false);
    const [previewImage, setPreviewImage] = useState(null);

    const [customerType, setCustomerType] = useState('ทั้งหมด');
    const [vehicleType, setVehicleType] = useState('ทั้งหมด');
    const options1 = ['บันทึกส่วนลดแล้ว', 'ยังไม่ได้บันทึกส่วนลด'];
    const options2 = ['ทั้งหมด', 'รายวัน', 'รายเดือน'];
    const options3 = ['ทั้งหมด', 'รถยนต์', 'มอเตอร์ไซต์'];

    const [open, setOpen] = useState(false);
    const [reason, setReason] = useState('');
    const [error, setError] = useState(false);
    const [selectedUuid, setSelectedUuid] = useState(null);
    const [openLicence, setOpenLicence] = useState(false);
    const [newLicence, setNewLicence] = useState('');
    const [reasonLicence, setReasonLicence] = useState('');
    const [errorLicence, setErrorLicence] = useState({ licence: false, reason: false });
    const { total, page, limit } = transactionStateStore;
    const documentReviewList = allData;
    const { startDate, setStartDate, endDate, setEndDate } = useDateTimeRange();
    const [searchPlate, setSearchPlate] = useState('');
    const [selectedField, setSelectedField] = useState('LICENSE_PLATE');

    const vehicleTypeMap = {
        ทั้งหมด: 'ALL',
        รถยนต์: 'CAR',
        มอเตอร์ไซต์: 'MOTORCYCLE'
    };

    const customerTypeMap = {
        ทั้งหมด: 'ALL',
        รายวัน: 'DAILY',
        รายเดือน: 'MONTHLY'
    };

    // ฟังก์ชัน reset pagination
    const resetPagination = () => {
        transactionStateStore.updatePage(1);
        transactionStateStore.updateOffset(0);
    };

    const handlePreviewImage = (url) => {
        if (url) {
            setPreviewImage(url);
            setPreviewOpen(true);
        }
    };

    const handleClose = () => {
        setPreviewOpen(false);
        setPreviewImage(null);
    };

    const handleCarOpen = (uuid) => {
        setSelectedUuid(uuid);
        setOpen(true);
    };

    const handleCarClose = () => {
        setOpen(false);
        setReason('');
        setError(false);
    };
    const filterKeyOptions = [
        { label: 'ทะเบียนรถ', value: 'LICENSE_PLATE' },
        { label: 'ชื่อ', value: 'CUSTOMER_NAME' },
        { label: 'รหัสบัตร', value: 'CARD_ID' }
    ];

    const fecthTransaction = async () => {
        const parkCode = getParkCode();
        const { offset, limit } = transactionStateStore;

        const startDateTimeStr = startDate?.format('YYYY-MM-DDTHH:mm:ss') ?? null;
        const endDateTimeStr = endDate?.format('YYYY-MM-DDTHH:mm:ss') ?? null;

        const transactionBody = new TransactionAllDto({
            parkCode,
            licencePlate: searchPlate,
            vehicleTypeCode: vehicleTypeMap[vehicleType] ?? 'ALL',
            offset,
            limit,
            startDateTime: startDateTimeStr,
            endDateTime: endDateTimeStr
        });

        const overviewBody = new TransactionOverviewDto({
            parkCode,
            startDateTime: startDateTimeStr,
            endDateTime: endDateTimeStr
        });

        const overviewResult = await transactionOverviewApiStore.handleTransactionOverviewApiStore(overviewBody);
        setParkingTotal(overviewResult?.response?.data?.parking_total_count ?? 0);
        setParkingIn(overviewResult?.response?.data?.parking_in_count ?? 0);
        setParkingOut(overviewResult?.response?.data?.parking_out_count ?? 0);

        const transactionResult = await transactionApiStore.handleTransactionApiStore(transactionBody);
        if (transactionResult.error) return;

        const items = transactionResult.response?.data?.items ?? [];
        const totalFromBackend = transactionResult.response?.data?.total ?? 0;

        setAllData(items);
        transactionStateStore.updateTransactionList(items);
        transactionStateStore.updateTotal(totalFromBackend);
    };

    const handleSetPage = (event, value) => {
        const newOffset = (value - 1) * limit;

        transactionStateStore.updatePage(value);
        transactionStateStore.updateOffset(newOffset);

        fecthTransaction();
    };

    const handleSearch = (value) => {
        resetPagination();
        setSearchPlate(value);
    };

    const handleVehicleTypeChange = (e, newValue) => {
        resetPagination();
        setVehicleType(newValue);
    };

    const closeImageDialog = () => transactionStateStore.updateIsOpenImageDialog(false);
    const closeWarningDialog = () => transactionStateStore.updateIsOpenWarningDialog(false);

    const handleConfirmCarOut = async () => {
        if (!reason.trim()) {
            setError(true);
            return;
        }

        const body = new StamptimeoutDTO({
            parking_uuid: selectedUuid,
            reason: reason
        });

        const result = await stampTimeoutApiStore.handleStampTimeoutService(body);
        if (!result.error) {
            const updatedList = result.response?.data ?? [];
            stampTimeoutStateStore.updateStampTimeoutList(updatedList);
            await fecthTransaction();
            handleCarClose();
        }
    };

    const handleReasonChange = (e) => {
        setReason(e.target.value);
        if (e.target.value.trim()) setError(false);
    };

    const handleChangeLicence = (uuid) => {
        setSelectedUuid(uuid);
        setOpenLicence(true);
    };

    const handleCloseLicence = () => {
        setOpenLicence(false);
        setNewLicence('');
        setReasonLicence('');
        setErrorLicence({ licence: false, reason: false });
    };

    const handleConfirmChangeLicence = async () => {
        let hasError = false;

        if (!newLicence.trim()) {
            setErrorLicence((prev) => ({ ...prev, licence: true }));
            hasError = true;
        }
        if (!reasonLicence.trim()) {
            setErrorLicence((prev) => ({ ...prev, reason: true }));
            hasError = true;
        }

        if (hasError) return;

        const body = new licencePlateDto({
            parking_uuid: selectedUuid,
            licence_plate: newLicence,
            reason: reasonLicence
        });

        const result = await changeLicenceplateApiStore.handleChangeLicenceplateService(body);
        if (!result.error) {
            const updatedList = result.response?.data ?? [];
            changeLicenceplateStateStore.updateChangeLicencepList(updatedList);
            await fecthTransaction();
            handleCloseLicence();
        }
    };

    useEffect(() => {
        resetPagination();
        fecthTransaction();
    }, [vehicleType, startDate, endDate, searchPlate]);

    return (
        <Box height={{ xs: '100%', md: 'calc(100vh - 128px)' }} overflow="hidden">
            <Grid sx={{ height: '100%' }}>
                <Box display="flex" flexDirection="column" height="100%">
                    <Grid container spacing={1} sx={{ mb: 0, mt: 0, alignItems: 'center', gap: { xs: '5px', md: '0px' } }}>
                        <Grid item xs={12} md={6} lg={2} sx={{ p: 0 }}>
                            <StartDateTimePicker value={startDate} onChange={setStartDate} pairedValue={endDate} maxDateTime={dayjs()} />
                        </Grid>
                        <Grid item xs={12} md={6} lg={2}>
                            <EndDateTimePicker value={endDate} onChange={setEndDate} pairedValue={startDate} maxDateTime={dayjs()} />
                        </Grid>
                    </Grid>

                    <Grid container spacing={1} sx={{ marginBottom: 1, marginTop: 1 }}>
                        <Grid item xs={12} md={4}>
                            <RevenueCard
                                primary="จำนวนรถเข้าจองทั้งหมด"
                                secondary={`${parkingTotal} คัน`}
                                color={theme.palette.success.main}
                                iconPrimary={IconArrowUpRight}
                            />
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <RevenueCard
                                primary="จำนวนรถที่อยู่ในลาน"
                                secondary={`${parkingIn} คัน`}
                                color="primary.dark"
                                iconPrimary={TimeToLeaveIcon}
                            />
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <RevenueCard
                                primary="จำนวนรถที่ออกจากลานแล้ว"
                                secondary={`${parkingOut} คัน`}
                                color="orange.dark"
                                iconPrimary={IconArrowDownLeft}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={1} sx={{ mb: 0, mt: 0.5, alignItems: 'center', gap: { xs: '5px', md: '0px' } }}>
                        <Grid item xs={12} md={4} lg={2}>
                            <LicencePlateFilter onSearch={handleSearch} />
                            {/* <LicencePlateFilterSelectType
                                filterOptions={filterKeyOptions}
                                value={searchPlate}
                                selectedField={selectedField}
                                onChangeValue={setSearchPlate}
                                onChangeField={setSelectedField}
                                onSearch={() => {
                                    monthlyCustomerStateStore.updateOffset(0);
                                    fetchMonthlyCustomerInfo();
                                }}
                                onClear={() => {
                                    setSearchPlate('');
                                    setSelectedField('LICENSE_PLATE');
                                }}
                            /> */}
                        </Grid>
                        <Grid item xs={12} md={4} lg={2}>
                            <Autocomplete
                                disableClearable
                                options={options3}
                                defaultValue="ทั้งหมด"
                                value={vehicleType}
                                onChange={(e, newValue) => setVehicleType(newValue)}
                                renderInput={(params) => <TextField {...params} label="ประเภทพาหนะ" />}
                                sx={{
                                    '& .MuiOutlinedInput-root': { padding: '5px' },
                                    '& .MuiInputBase-input': { backgroundColor: 'white' },
                                    '& .MuiInputBase-root': { backgroundColor: 'white' }
                                }}
                            />
                        </Grid>
                    </Grid>

                    <Box py={1} sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                        {documentReviewList.length === 0 && !isLoading ? (
                            <Box
                                sx={{
                                    '& .MuiCardMedia-img': {
                                        width: { xs: '100%', sm: '100%', md: 'auto' },
                                        height: { xs: 'auto', sm: 'auto', md: '100%' }
                                    }
                                }}
                            >
                                <ListEmpty />
                            </Box>
                        ) : (
                            <Paper
                                sx={{
                                    width: '100%',
                                    overflow: 'hidden',
                                    padding: 1,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    height: '100%'
                                }}
                            >
                                <TableContainer sx={{ flex: '1 1 auto', overflow: 'auto', scrollbarGutter: 'stable' }}>
                                    <Table stickyHeader sx={{ tableLayout: 'fixed' }}>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell
                                                    sx={{
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        width: '15%',
                                                        backgroundColor: 'primary.light'
                                                    }}
                                                >
                                                    เลขทะเบียน
                                                </TableCell>
                                                <TableCell
                                                    sx={{
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        width: '20%',
                                                        backgroundColor: 'primary.light'
                                                    }}
                                                >
                                                    เวลาเข้า
                                                </TableCell>
                                                <TableCell
                                                    sx={{
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        width: '20%',
                                                        backgroundColor: 'primary.light'
                                                    }}
                                                >
                                                    เวลาออก
                                                </TableCell>
                                                <TableCell
                                                    sx={{
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        width: '15%',
                                                        backgroundColor: 'primary.light'
                                                    }}
                                                >
                                                    เวลาจอด
                                                </TableCell>
                                                <TableCell
                                                    sx={{
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        width: '15%',
                                                        backgroundColor: 'primary.light'
                                                    }}
                                                >
                                                    บันทึกส่วนลด
                                                </TableCell>
                                                <TableCell
                                                    sx={{
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        width: '15%',
                                                        backgroundColor: 'primary.light'
                                                    }}
                                                >
                                                    ประเภทลูกค้า
                                                </TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {documentReviewList.map((row) => (
                                                <TableRow key={row.uuid} sx={{ '& > td': { padding: 0, border: 'none' } }}>
                                                    <TableCell colSpan={7} sx={{ padding: 0, border: 'none' }}>
                                                        <Accordion
                                                            sx={{
                                                                width: '100%',
                                                                boxShadow: 'none',
                                                                margin: 0,
                                                                '&::before': { display: 'none' },
                                                                '&.Mui-expanded': { margin: 0 },
                                                                borderBottom: '1px solid #e0e0e052'
                                                            }}
                                                        >
                                                            <AccordionSummary
                                                                expandIcon={<KeyboardArrowDownIcon />}
                                                                sx={{
                                                                    padding: 0,
                                                                    margin: 0,
                                                                    minHeight: 'auto',
                                                                    '& .MuiAccordionSummary-content': {
                                                                        margin: 0,
                                                                        padding: 0
                                                                    },
                                                                    '&.Mui-expanded': {
                                                                        minHeight: 'auto',
                                                                        margin: 0
                                                                    }
                                                                }}
                                                            >
                                                                <Box
                                                                    sx={{
                                                                        display: 'flex',
                                                                        width: '100%',
                                                                        alignItems: 'center',
                                                                        padding: 0,
                                                                        margin: 0
                                                                    }}
                                                                >
                                                                    <Box sx={{ width: '15.5%', padding: '20px 12px' }}>
                                                                        {row.license_plate}
                                                                    </Box>
                                                                    <Box sx={{ width: '20.5%', padding: '20px 8px' }}>
                                                                        {dayjs(row.parking_datetime_in).format('DD/MM/YYYY HH:mm:ss น.')}
                                                                    </Box>
                                                                    <Box sx={{ width: '20.3%', padding: '20px 8px' }}>
                                                                        {row.parking_datetime_out
                                                                            ? dayjs(row.parking_datetime_out).format(
                                                                                  'DD/MM/YYYY HH:mm:ss น.'
                                                                              )
                                                                            : 'ยังไม่ออก'}
                                                                    </Box>
                                                                    <Box sx={{ width: '15.3%', padding: '20px 8px' }}>
                                                                        {(() => {
                                                                            if (!row.parking_datetime_out) {
                                                                                return '-';
                                                                            }

                                                                            const start = dayjs(row.parking_datetime_in);
                                                                            const end = dayjs(row.parking_datetime_out);
                                                                            const diff = dayjs.duration(end.diff(start));

                                                                            const days = diff.days();
                                                                            const hours = String(diff.hours()).padStart(2, '0');
                                                                            const minutes = String(diff.minutes()).padStart(2, '0');

                                                                            return days > 0
                                                                                ? `${days} วัน ${hours}:${minutes} น.`
                                                                                : `${hours}:${minutes} น.`;
                                                                        })()}
                                                                    </Box>
                                                                    <Box sx={{ width: '15%', padding: '20px 8px' }}>
                                                                        {row.estamps.length === 0 ? 'ยังไม่มีส่วนลด' : 'มีส่วนลด'}
                                                                    </Box>
                                                                    <Box sx={{ width: '10%', padding: '20px 8px' }}>
                                                                        {row.customer_type?.name_th}
                                                                    </Box>
                                                                    <Box sx={{ width: '0%', padding: '20px 8px' }} />
                                                                </Box>
                                                            </AccordionSummary>

                                                            <AccordionDetails
                                                                sx={{
                                                                    padding: '0px 0px',
                                                                    margin: '0px 0px',
                                                                    borderRadius: '8px'
                                                                }}
                                                            >
                                                                <Box
                                                                    sx={{
                                                                        display: 'flex',
                                                                        gap: '15px',
                                                                        flexDirection: { xs: 'column', sm: 'row' },
                                                                        mb: 2
                                                                    }}
                                                                >
                                                                    <Card
                                                                        sx={{
                                                                            flex: 1,
                                                                            backgroundColor: alpha(theme.palette.success.light, 0.3),
                                                                            borderRadius: '10px',
                                                                            border: 'bold'
                                                                        }}
                                                                    >
                                                                        <CardHeader
                                                                            title="ขาเข้า"
                                                                            titleTypographyProps={{
                                                                                fontWeight: 'bold',
                                                                                color: 'grey'
                                                                            }}
                                                                            action={<IconArrowUpRight color="grey" />}
                                                                            sx={{
                                                                                '& .MuiCardHeader-title': { fontSize: '14px' },
                                                                                pb: 0,
                                                                                borderTopLeftRadius: '10px',
                                                                                borderTopRightRadius: '10px'
                                                                            }}
                                                                        />
                                                                        <CardContent sx={{ pt: 1 }}>
                                                                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                                                                <Box
                                                                                    sx={{
                                                                                        display: 'flex',
                                                                                        alignItems: 'center',
                                                                                        justifyContent: 'space-between',
                                                                                        backgroundColor: 'white',
                                                                                        borderRadius: 1,
                                                                                        p: 1
                                                                                    }}
                                                                                >
                                                                                    <Box
                                                                                        sx={{
                                                                                            display: 'flex',
                                                                                            alignItems: 'center',
                                                                                            gap: 1
                                                                                        }}
                                                                                    >
                                                                                        <Typography
                                                                                            variant="body1"
                                                                                            sx={{ fontWeight: 'bold' }}
                                                                                        >
                                                                                            รูปหน้ารถ:
                                                                                        </Typography>
                                                                                        <Typography variant="body1">
                                                                                            {row.license_plate_time_in_img_location
                                                                                                ? getEllipsisFileName(
                                                                                                      row.license_plate_time_in_img_location
                                                                                                  )
                                                                                                : '-'}
                                                                                        </Typography>
                                                                                    </Box>
                                                                                    <Box>
                                                                                        <Button
                                                                                            onClick={() =>
                                                                                                handlePreviewImage(
                                                                                                    row.license_plate_time_in_img_location
                                                                                                )
                                                                                            }
                                                                                            disabled={
                                                                                                !row.license_plate_time_in_img_location
                                                                                            }
                                                                                            color={
                                                                                                row.license_plate_time_in_img_location
                                                                                                    ? 'primary'
                                                                                                    : 'inherit'
                                                                                            }
                                                                                            size="small"
                                                                                            startIcon={<VisibilityIcon />}
                                                                                        ></Button>
                                                                                    </Box>
                                                                                </Box>
                                                                                <Box
                                                                                    sx={{
                                                                                        display: 'flex',
                                                                                        alignItems: 'center',
                                                                                        justifyContent: 'space-between',
                                                                                        backgroundColor: 'white',
                                                                                        borderRadius: 1,
                                                                                        p: 1
                                                                                    }}
                                                                                >
                                                                                    <Box
                                                                                        sx={{
                                                                                            display: 'flex',
                                                                                            alignItems: 'center',
                                                                                            gap: 1
                                                                                        }}
                                                                                    >
                                                                                        <Typography
                                                                                            variant="body1"
                                                                                            sx={{ fontWeight: 'bold' }}
                                                                                        >
                                                                                            รูปคนขับ:
                                                                                        </Typography>
                                                                                        <Typography variant="body1">
                                                                                            {row.driver_time_in_img_location
                                                                                                ? getEllipsisFileName(
                                                                                                      row.driver_time_in_img_location
                                                                                                  )
                                                                                                : '-'}
                                                                                        </Typography>
                                                                                    </Box>
                                                                                    <Box>
                                                                                        <Button
                                                                                            onClick={() =>
                                                                                                handlePreviewImage(
                                                                                                    row.driver_time_in_img_location
                                                                                                )
                                                                                            }
                                                                                            disabled={!row.driver_time_in_img_location}
                                                                                            color={
                                                                                                row.driver_time_in_img_location
                                                                                                    ? 'primary'
                                                                                                    : 'inherit'
                                                                                            }
                                                                                            size="small"
                                                                                            startIcon={<VisibilityIcon />}
                                                                                        ></Button>
                                                                                    </Box>
                                                                                </Box>
                                                                            </Box>
                                                                        </CardContent>
                                                                    </Card>

                                                                    <Card
                                                                        sx={{
                                                                            flex: 1,
                                                                            backgroundColor: alpha(theme.palette.error.light, 0.2),
                                                                            borderRadius: '10px',
                                                                            border: 'none'
                                                                        }}
                                                                    >
                                                                        <CardHeader
                                                                            title="ขาออก"
                                                                            titleTypographyProps={{
                                                                                fontWeight: 'bold',
                                                                                color: 'grey'
                                                                            }}
                                                                            action={<IconArrowDownLeft color="grey" />}
                                                                            sx={{
                                                                                '& .MuiCardHeader-title': { fontSize: '14px' },
                                                                                pb: 0,
                                                                                borderTopLeftRadius: '10px',
                                                                                borderTopRightRadius: '10px'
                                                                            }}
                                                                        />
                                                                        <CardContent sx={{ pt: 1 }}>
                                                                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                                                                <Box
                                                                                    sx={{
                                                                                        display: 'flex',
                                                                                        alignItems: 'center',
                                                                                        justifyContent: 'space-between',
                                                                                        backgroundColor: 'white',
                                                                                        borderRadius: 1,
                                                                                        p: 1
                                                                                    }}
                                                                                >
                                                                                    <Box
                                                                                        sx={{
                                                                                            display: 'flex',
                                                                                            alignItems: 'center',
                                                                                            gap: 1
                                                                                        }}
                                                                                    >
                                                                                        <Typography
                                                                                            variant="body1"
                                                                                            sx={{ fontWeight: 'bold' }}
                                                                                        >
                                                                                            รูปหน้ารถ:
                                                                                        </Typography>
                                                                                        <Typography variant="body1">
                                                                                            {row.license_plate_time_out_img_location
                                                                                                ? getEllipsisFileName(
                                                                                                      row.license_plate_time_out_img_location
                                                                                                  )
                                                                                                : '-'}
                                                                                        </Typography>
                                                                                    </Box>
                                                                                    <Box>
                                                                                        <Button
                                                                                            onClick={() =>
                                                                                                handlePreviewImage(
                                                                                                    row.license_plate_time_out_img_location
                                                                                                )
                                                                                            }
                                                                                            disabled={
                                                                                                !row.license_plate_time_out_img_location
                                                                                            }
                                                                                            color={
                                                                                                row.license_plate_time_out_img_location
                                                                                                    ? 'primary'
                                                                                                    : 'inherit'
                                                                                            }
                                                                                            size="small"
                                                                                            startIcon={<VisibilityIcon />}
                                                                                        ></Button>
                                                                                    </Box>
                                                                                </Box>
                                                                                <Box
                                                                                    sx={{
                                                                                        display: 'flex',
                                                                                        alignItems: 'center',
                                                                                        justifyContent: 'space-between',
                                                                                        backgroundColor: 'white',
                                                                                        borderRadius: 1,
                                                                                        p: 1
                                                                                    }}
                                                                                >
                                                                                    <Box
                                                                                        sx={{
                                                                                            display: 'flex',
                                                                                            alignItems: 'center',
                                                                                            gap: 1
                                                                                        }}
                                                                                    >
                                                                                        <Typography
                                                                                            variant="body1"
                                                                                            sx={{ fontWeight: 'bold' }}
                                                                                        >
                                                                                            รูปคนขับ:
                                                                                        </Typography>
                                                                                        <Typography variant="body1">
                                                                                            {row.driver_time_out_img_location
                                                                                                ? getEllipsisFileName(
                                                                                                      row.driver_time_out_img_location
                                                                                                  )
                                                                                                : '-'}
                                                                                        </Typography>
                                                                                    </Box>
                                                                                    <Box>
                                                                                        <Button
                                                                                            onClick={() =>
                                                                                                handlePreviewImage(
                                                                                                    row.driver_time_out_img_location
                                                                                                )
                                                                                            }
                                                                                            disabled={!row.driver_time_out_img_location}
                                                                                            color={
                                                                                                row.driver_time_out_img_location
                                                                                                    ? 'primary'
                                                                                                    : 'inherit'
                                                                                            }
                                                                                            size="small"
                                                                                            startIcon={<VisibilityIcon />}
                                                                                        ></Button>
                                                                                    </Box>
                                                                                </Box>
                                                                            </Box>
                                                                        </CardContent>
                                                                    </Card>
                                                                </Box>

                                                                <Dialog
                                                                    open={previewOpen}
                                                                    onClose={handleClose}
                                                                    maxWidth="md"
                                                                    PaperProps={{
                                                                        sx: {
                                                                            boxShadow: 'none', // ลบ shadow ออก
                                                                            padding: 1.5
                                                                        }
                                                                    }}
                                                                    BackdropProps={{
                                                                        style: {
                                                                            backgroundColor: 'rgba(0, 0, 0, 0.1)' // เปลี่ยนเป็นสีจางๆ
                                                                        }
                                                                    }}
                                                                >
                                                                    <DialogContent sx={{ p: 0 }}>
                                                                        {previewImage && (
                                                                            <img
                                                                                src={previewImage}
                                                                                alt="Preview"
                                                                                style={{ width: '100%', height: 'auto' }}
                                                                            />
                                                                        )}
                                                                    </DialogContent>
                                                                </Dialog>

                                                                <Box
                                                                    sx={{
                                                                        display: 'flex',
                                                                        width: '100%',
                                                                        padding: '10px',
                                                                        justifyContent: 'flex-end',
                                                                        margin: 0
                                                                    }}
                                                                >
                                                                    <Button
                                                                        variant="outlined"
                                                                        size="small"
                                                                        sx={{ mr: 1 }}
                                                                        onClick={() => handleCarOpen(row.uuid)}
                                                                        disabled={!!row.parking_datetime_out}
                                                                    >
                                                                        นำรถออก
                                                                    </Button>
                                                                    <Button
                                                                        variant="outlined"
                                                                        size="small"
                                                                        onClick={() => handleChangeLicence(row.uuid)}
                                                                    >
                                                                        แก้ไขทะเบียนรถ
                                                                    </Button>
                                                                </Box>

                                                                <Dialog
                                                                    open={open}
                                                                    onClose={handleCarClose}
                                                                    maxWidth="sm"
                                                                    fullWidth
                                                                    PaperProps={{
                                                                        sx: {
                                                                            boxShadow: 'none', // ลบ shadow ออก
                                                                            padding: 1.5
                                                                        }
                                                                    }}
                                                                    BackdropProps={{
                                                                        style: {
                                                                            backgroundColor: 'rgba(0, 0, 0, 0.1)' // เปลี่ยนเป็นสีจางๆ
                                                                        }
                                                                    }}
                                                                >
                                                                    <DialogTitle sx={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                                                                        กรอกเหตุผลการนำรถออก
                                                                    </DialogTitle>

                                                                    <DialogContent>
                                                                        <TextField
                                                                            margin="dense"
                                                                            label="เหตุผล"
                                                                            type="text"
                                                                            fullWidth
                                                                            variant="outlined"
                                                                            multiline
                                                                            minRows={5}
                                                                            value={reason}
                                                                            onChange={handleReasonChange}
                                                                            error={error}
                                                                            helperText={error ? 'กรุณากรอกเหตุผลก่อนยืนยัน' : ''}
                                                                            sx={{ mt: 1 }}
                                                                        />
                                                                    </DialogContent>

                                                                    <DialogActions>
                                                                        <Button variant="outlined" size="medium" onClick={handleCarClose}>
                                                                            ยกเลิก
                                                                        </Button>
                                                                        <Button
                                                                            variant="contained"
                                                                            size="medium"
                                                                            onClick={handleConfirmCarOut}
                                                                            sx={{
                                                                                backgroundColor: '#d32f2f',
                                                                                '&:hover': { backgroundColor: '#b71c1c' }
                                                                            }}
                                                                        >
                                                                            ยืนยัน
                                                                        </Button>
                                                                    </DialogActions>
                                                                </Dialog>

                                                                <Dialog
                                                                    open={openLicence}
                                                                    onClose={handleCloseLicence}
                                                                    maxWidth="sm"
                                                                    fullWidth
                                                                    PaperProps={{
                                                                        sx: {
                                                                            boxShadow: 'none', // ลบ shadow ออก
                                                                            padding: 1.5
                                                                        }
                                                                    }}
                                                                    BackdropProps={{
                                                                        style: {
                                                                            backgroundColor: 'rgba(0, 0, 0, 0.1)' // เปลี่ยนเป็นสีจางๆ
                                                                        }
                                                                    }}
                                                                >
                                                                    <DialogTitle sx={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                                                                        แก้ไขทะเบียนรถ
                                                                    </DialogTitle>

                                                                    <DialogContent>
                                                                        <TextField
                                                                            autoFocus
                                                                            margin="dense"
                                                                            label="ทะเบียนใหม่"
                                                                            type="text"
                                                                            fullWidth
                                                                            variant="outlined"
                                                                            value={newLicence}
                                                                            onChange={(e) => {
                                                                                setNewLicence(e.target.value);
                                                                                setErrorLicence((prev) => ({ ...prev, licence: false }));
                                                                            }}
                                                                            error={errorLicence.licence}
                                                                            helperText={errorLicence.licence ? 'กรุณากรอกทะเบียนใหม่' : ''}
                                                                            sx={{ mt: 1 }}
                                                                        />

                                                                        <TextField
                                                                            margin="dense"
                                                                            label="เหตุผลที่เปลี่ยน"
                                                                            type="text"
                                                                            fullWidth
                                                                            variant="outlined"
                                                                            multiline
                                                                            minRows={3}
                                                                            value={reasonLicence}
                                                                            onChange={(e) => {
                                                                                setReasonLicence(e.target.value);
                                                                                setErrorLicence((prev) => ({ ...prev, reason: false }));
                                                                            }}
                                                                            error={errorLicence.reason}
                                                                            helperText={errorLicence.reason ? 'กรุณากรอกเหตุผล' : ''}
                                                                            sx={{ mt: 2 }}
                                                                        />
                                                                    </DialogContent>

                                                                    <DialogActions>
                                                                        <Button
                                                                            variant="outlined"
                                                                            size="medium"
                                                                            onClick={handleCloseLicence}
                                                                        >
                                                                            ยกเลิก
                                                                        </Button>
                                                                        <Button
                                                                            variant="contained"
                                                                            size="medium"
                                                                            onClick={handleConfirmChangeLicence}
                                                                            sx={{
                                                                                backgroundColor: '#d32f2f',
                                                                                '&:hover': { backgroundColor: '#b71c1c' }
                                                                            }}
                                                                        >
                                                                            ยืนยัน
                                                                        </Button>
                                                                    </DialogActions>
                                                                </Dialog>
                                                            </AccordionDetails>
                                                        </Accordion>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </Paper>
                        )}
                    </Box>

                    {allData.length > 0 && (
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

export default observer(Transaction);
