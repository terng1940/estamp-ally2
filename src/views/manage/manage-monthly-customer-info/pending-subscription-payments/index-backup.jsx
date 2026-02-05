import React, { useEffect, useState, useCallback } from 'react';
import { useStores } from 'contexts/StoreContext';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Pagination from '@mui/material/Pagination';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';

import WarningDialog from 'views/components/dialog/WarningDialog';
import ImageDialog from 'views/components/dialog/ImageDialog';
import GradientCircularProgressDialog from 'views/components/dialog/GradientCircularProgressDialog';
import ListEmpty from 'views/components/empty/ListEmpty';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import { PendingSubscriptionPaymentsDto } from 'dto/pending-subscription-payments/PendingSubscriptionPaymentsDto';
import { RejectiontReasonRequestDto } from 'dto/rejectiont-reason/RejectiontReasonRequestDto';
import { MonthlyFeeDto } from 'dto/pending-subscription-payments/MonthlyFeeDto';
import { MemberUuidDto } from 'dto/pending-subscription-payments/OrderMemberDto';
import { CalculationMonthlyDto } from 'dto/pending-subscription-payments/CalculationMonthlyDto';
import { PaymentCashDto } from 'dto/pending-subscription-payments/PaymentCashDto';
import { PaymentQRDto } from 'dto/pending-subscription-payments/PaymentQRDto';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import Stack from '@mui/material/Stack';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { getParkCode, getParkUuid } from 'utils/crypto';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import QRCode from 'react-qr-code';
import thaiQr from '../../../../assets/images/thai-qr-payment.svg';
import promptPay from '../../../../assets/images/prompt-pay.png';
import CircularProgress from '@mui/material/CircularProgress';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { observer } from 'mobx-react-lite';

const PendingSubscriptionPayments = () => {
    const {
        pendingSubscriptionPaymentsApiStore,
        pendingSubscriptionPaymentsStateStore,
        documentReviewApiStore,
        rejectionReasonApiStore,
        rejectionReasonStateStore,
        monthlyFeeApiStore,
        orderMemberApiStore,
        calculationMonthlyFeeApiStore,
        calculationMonthlyStateStore,
        paymentQRStateStore,
        paymentQRApiStore,
        paymentCashStateStore,
        paymentCashApiStore
    } = useStores();

    const { isLoading: isLoadingPendingReview } = pendingSubscriptionPaymentsApiStore;
    const { isLoading: isLoadingdocumentReview } = documentReviewApiStore;
    const { isLoading: isRejectionReason } = rejectionReasonApiStore;
    const { total, page, limit, srcImageDialog, pendingPaymentList: documentReviewList } = pendingSubscriptionPaymentsStateStore;
    const { isOpenImageDialog, isOpenWarningDialog, titleWarningDialog, contentWarningDialog } = pendingSubscriptionPaymentsStateStore;

    const [rowStates, setRowStates] = useState({});
    const [expandedRows, setExpandedRows] = useState({});
    const [rowDetails, setRowDetails] = useState({});
    const [orderUuids, setOrderUuids] = useState({});
    const [loadingRows, setLoadingRows] = useState({});
    const [startDatePicker, setStartDatePicker] = useState(dayjs());
    const [endDatePicker, setEndDatePicker] = useState(dayjs());
    const parkUuid = getParkUuid();
    const [isFirstRender, setIsFirstRender] = useState(true);
    const [clickTimeouts, setClickTimeouts] = useState({});

    const currentPage = page;
    const itemsPerPage = limit;
    const currentItems = documentReviewList;
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success' // 'success' | 'error' | 'warning' | 'info'
    });

    const statusText = {
        WAITING_INITIAL_PAYMENT: 'รอชำระเงิน',
        WAITING_RENEWAL_PAYMENT: 'รอชำระเงิน',
        COMPLETED: 'เสร็จสิ้น',
        CANCELLED: 'ยกเลิก'
    };

    const [cashPaymentDialog, setCashPaymentDialog] = useState({
        isOpen: false,
        itemUuid: null,
        memberName: '',
        amount: 0,
        loading: false
    });

    const [qrPaymentDialog, setQrPaymentDialog] = useState({
        isOpen: false,
        itemUuid: null,
        memberName: '',
        amount: 0,
        loading: false,
        qrCode: null,
        orderRef: null,
        transactionRef: null
    });

    const updateRowState = (itemUuid, updates) => {
        setRowStates((prev) => ({
            ...prev,
            [itemUuid]: {
                ...prev[itemUuid],
                ...updates
            }
        }));
    };

    const initializeRowState = (item) => {
        const membershipRenewal = item.membership_renewals?.[0];
        const quantity = 1;
        const amount = membershipRenewal?.item?.amount_include_vat ?? 1;
        const startDate = dayjs();

        return {
            date: startDate,
            value: quantity,
            totalAmount: amount,
            calculationData: null,
            loadingCalculation: false
        };
    };

    const resetPagination = useCallback(() => {
        pendingSubscriptionPaymentsStateStore.updatePage(1);
        pendingSubscriptionPaymentsStateStore.updateOffset(0);
    }, [pendingSubscriptionPaymentsStateStore]);

    const fetchSubscriptionPayment = async () => {
        try {
            const { offset, limit } = pendingSubscriptionPaymentsStateStore;
            const parkCode = getParkCode();
            const startDateTimeStr = startDatePicker ? startDatePicker.format('YYYY-MM-DD') : null;
            const endDateTimeStr = endDatePicker ? endDatePicker.format('YYYY-MM-DD') : null;

            const body = new PendingSubscriptionPaymentsDto({
                parkCode,
                startDate: startDateTimeStr,
                endDate: endDateTimeStr,
                offset,
                limit
            });

            const result = await pendingSubscriptionPaymentsApiStore.handlePendingSubscriptionPaymentsService(body);
            console.log('fetchSubscriptionPayment', result);
            const { response } = result;

            if (result.error) return;

            const items = result.response?.data?.items ?? [];

            const initialRowStates = {};
            items.forEach((item) => {
                initialRowStates[item.uuid] = initializeRowState(item);
            });
            setRowStates(initialRowStates);

            setExpandedRows({});
            setRowDetails({});
            setOrderUuids({});

            const resData = response?.data;
            pendingSubscriptionPaymentsStateStore.updatePendingPaymentList(resData?.items ?? []);
            pendingSubscriptionPaymentsStateStore.updateTotal(resData?.total ?? 0);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchMonthlyFee = async (itemUuid, quantity) => {
        try {
            const body = new MonthlyFeeDto({
                park_uuid: parkUuid,
                member_uuid: itemUuid,
                customer_type_code: 'MEMBER',
                vehicle_type_code: 'CAR',
                quantity: quantity
            });
            const result = await monthlyFeeApiStore.handleMonthlyFeeService(body);

            if (!result.error) {
                const responseData = result.response?.data;
                updateRowState(itemUuid, { totalAmount: responseData.total_amount || 0 });
            }
        } catch (err) {
            console.error('💥 Error:', err);
        }
    };

    const fetchRowDetails = async (itemUuid) => {
        setLoadingRows((prev) => ({ ...prev, [itemUuid]: true }));

        try {
            const body = new MemberUuidDto({
                member_uuid: itemUuid,
                item_master_code: 'pa24010003'
            });
            const result = await orderMemberApiStore.handleOrderMemberService(body);
            if (!result.error) {
                const responseData = result.response?.data;
                setRowDetails((prev) => ({
                    ...prev,
                    [itemUuid]: responseData
                }));

                if (responseData?.uuid) {
                    setOrderUuids((prev) => ({
                        ...prev,
                        [itemUuid]: responseData.uuid
                    }));
                }
            }
        } catch (err) {
            console.error('💥 Error fetching row details:', err);
        } finally {
            setLoadingRows((prev) => ({ ...prev, [itemUuid]: false }));
        }
    };

    const handleCashPayment = async (itemUuid) => {
        try {
            const orderUuid = orderUuids[itemUuid];
            const rowState = rowStates[itemUuid];
            const startDate = rowState.date.format('YYYY-MM-DD');
            const durationMonth = rowState.value;

            if (!orderUuid) {
                await fetchRowDetails(itemUuid);
            }

            const updatedOrderUuid = orderUuids[itemUuid];
            if (!updatedOrderUuid) {
                return;
            }

            updateRowState(itemUuid, { loadingCalculation: true });

            const body = new CalculationMonthlyDto({
                orderUuid: orderUuid,
                startDate: startDate,
                durationMonth: durationMonth
            });

            const result = await calculationMonthlyFeeApiStore.handleCalculationMonthlyFeeService(body);

            if (!result.error) {
                const responseData = result.response?.data;
                updateRowState(itemUuid, {
                    calculationData: responseData,
                    loadingCalculation: false
                });

                const memberName =
                    documentReviewList.find((item) => item.uuid === itemUuid)?.member_registration[0]?.member_registration_detail
                        ?.first_name_th +
                    ' ' +
                    documentReviewList.find((item) => item.uuid === itemUuid)?.member_registration[0]?.member_registration_detail
                        ?.last_name_th;

                setCashPaymentDialog({
                    isOpen: true,
                    itemUuid: itemUuid,
                    memberName: memberName || 'ไม่พบชื่อสมาชิก',
                    amount: responseData.amount_include_vat || 0,
                    loading: false,
                    calculationResult: result
                });
            } else {
                updateRowState(itemUuid, { loadingCalculation: false });
            }
        } catch (err) {
            updateRowState(itemUuid, { loadingCalculation: false });
        }
    };

    const handleQRPayment = async (itemUuid) => {
        try {
            const orderUuid = orderUuids[itemUuid];
            const rowState = rowStates[itemUuid];

            if (!orderUuid) {
                await fetchRowDetails(itemUuid);
            }

            const finalOrderUuid = orderUuids[itemUuid];
            if (!finalOrderUuid) {
                return;
            }

            updateRowState(itemUuid, { loadingCalculation: true });

            const calculationBody = new CalculationMonthlyDto({
                orderUuid: finalOrderUuid,
                startDate: rowState.date.format('YYYY-MM-DD'),
                durationMonth: rowState.value
            });

            const calculationResult = await calculationMonthlyFeeApiStore.handleCalculationMonthlyFeeService(calculationBody);

            if (calculationResult.error) throw new Error('คำนวณยอดเงินล้มเหลว');

            const calculationData = calculationResult.response?.data;
            if (!calculationData) throw new Error('ไม่ได้รับข้อมูลการคำนวณ');

            const qrBody = new PaymentQRDto({
                orderUuid: finalOrderUuid
            });

            const qrResult = await paymentQRApiStore.handlePaymentQRService(qrBody);
            if (qrResult.error) throw new Error('สร้าง QR Code ล้มเหลว');

            const qrData = qrResult.response?.data;
            const memberItem = documentReviewList.find((item) => item.uuid === itemUuid);
            const memberName =
                memberItem?.member_registration[0]?.member_registration_detail?.first_name_th +
                ' ' +
                memberItem?.member_registration[0]?.member_registration_detail?.last_name_th;

            setQrPaymentDialog({
                isOpen: true,
                itemUuid: itemUuid,
                memberName: memberName || 'ไม่พบชื่อสมาชิก',
                amount: calculationData.amount_include_vat || 0,
                qrCode: qrData.payment_qr_code,
                orderRef: qrData.order_ref
            });

            updateRowState(itemUuid, {
                calculationData: calculationData,
                loadingCalculation: false
            });
        } catch (err) {
            console.error('💥 Error ในการชำระพร้อมเพย์:', err);
            updateRowState(itemUuid, { loadingCalculation: false });
        }
    };

    const handleConfirmCashPayment = async () => {
        setCashPaymentDialog((prev) => ({ ...prev, loading: true }));

        try {
            const { itemUuid, amount, calculationResult } = cashPaymentDialog;
            const fromCal = calculationResult?.response?.data.order_ref;
            const orderUuid = orderUuids[itemUuid];
            const orderRef = fromCal;
            const amountPaid = amount;
            const deviceName = 'ALLY';

            const cashPaymentBody = new PaymentCashDto({
                orderUuid: orderUuid,
                orderRef: orderRef,
                amountPaid: amountPaid,
                deviceName: deviceName
            });

            const result = await paymentCashApiStore.handlePaymentCashService(cashPaymentBody);
            if (result.error) {
                throw new Error(result.error.message || 'การชำระเงินล้มเหลว');
            }

            const responseData = result.response?.data;
            if (!responseData) {
                throw new Error('ไม่ได้รับข้อมูลตอบกลับจากระบบ');
            }

            if (responseData.status && responseData.status !== 'SUCCESS') {
                throw new Error(`การชำระเงินไม่สำเร็จ: ${responseData.status}`);
            }

            await new Promise((resolve) => setTimeout(resolve, 2000));

            setSnackbar({
                open: true,
                message: 'ชำระเงินสำเร็จเรียบร้อยแล้ว',
                severity: 'success'
            });

            setCashPaymentDialog({
                isOpen: false,
                itemUuid: null,
                memberName: '',
                amount: 0,
                loading: false
            });
            refresh();
        } catch (err) {
            console.error('❌ Error ในการยืนยันชำระเงิน:', err);
            setSnackbar({
                open: true,
                message: err.message || 'การชำระเงินล้มเหลว',
                severity: 'error'
            });
            setCashPaymentDialog((prev) => ({ ...prev, loading: false }));
        }
    };

    const handleCloseSnackbar = () => {
        setSnackbar((prev) => ({
            ...prev,
            open: false
        }));
    };

    const handleCloseCashPaymentDialog = () => {
        setCashPaymentDialog({
            isOpen: false,
            itemUuid: null,
            memberName: '',
            amount: 0,
            loading: false
        });
    };
    const handleCloseQRPaymentDialog = () => {
        setQrPaymentDialog({
            isOpen: false,
            itemUuid: null,
            memberName: '',
            amount: 0,
            qrCode: null,
            orderRef: null
        });
    };

    const handleAccordionExpand = async (itemUuid, isExpanded) => {
        if (clickTimeouts[itemUuid]) {
            clearTimeout(clickTimeouts[itemUuid]);
        }

        setExpandedRows((prev) => ({ ...prev, [itemUuid]: isExpanded }));

        if (isExpanded && !rowDetails[itemUuid] && !loadingRows[itemUuid]) {
            const timeoutId = setTimeout(async () => {
                await fetchRowDetails(itemUuid);
            }, 200);

            setClickTimeouts((prev) => ({
                ...prev,
                [itemUuid]: timeoutId
            }));
        }
    };

    const fetchGetRejectiontReason = async () => {
        const body = new RejectiontReasonRequestDto({ sortLang: 'th' });
        const result = await rejectionReasonApiStore.handleRejectionReasonAllService(body);
        const { error, response } = result;
        if (error) return;

        const resData = response?.data;
        let rejectionReasonList = [null];
        if (resData && Array.isArray(resData) && resData.length > 0) {
            rejectionReasonList = [null, ...resData];
        }
        rejectionReasonStateStore.updateRejectionReasonList(rejectionReasonList);
    };

    const handlePageChange = (event, value) => {
        const newOffset = (value - 1) * pendingSubscriptionPaymentsStateStore.limit;

        pendingSubscriptionPaymentsStateStore.updatePage(value);
        pendingSubscriptionPaymentsStateStore.updateOffset(newOffset);
        fetchSubscriptionPayment();
    };

    const handleOnChangeSearch = (event) => {
        const value = event.target.value;
        if (value === '') {
            pendingSubscriptionPaymentsStateStore.updateFilterLicencePlate(value);
            refresh();
        }
    };

    const closeImageDialog = () => pendingSubscriptionPaymentsStateStore.updateIsOpenImageDialog(false);
    const closeWarningDialog = () => pendingSubscriptionPaymentsStateStore.updateIsOpenWarningDialog(false);

    const refresh = useCallback(() => {
        resetPagination();
        fetchSubscriptionPayment();
    }, [resetPagination, fetchSubscriptionPayment]);

    const handleIncrement = async (itemUuid) => {
        const currentState = rowStates[itemUuid];
        if (currentState.value < 6) {
            const newValue = currentState.value + 1;
            updateRowState(itemUuid, { value: newValue });
            await fetchMonthlyFee(itemUuid, newValue);
        }
    };

    const handleDecrement = async (itemUuid) => {
        const currentState = rowStates[itemUuid];
        if (currentState.value > 1) {
            const newValue = currentState.value - 1;
            updateRowState(itemUuid, { value: newValue });
            await fetchMonthlyFee(itemUuid, newValue);
        }
    };

    const handleDateChange = (itemUuid, newValue) => {
        updateRowState(itemUuid, { date: newValue });
    };

    const handleStartDateChange = useCallback(
        (newValue) => {
            setStartDatePicker(newValue);
            resetPagination(); // ✅ Reset pagination เมื่อเปลี่ยนวันที่
        },
        [resetPagination]
    );

    const handleEndDateChange = useCallback(
        (newValue) => {
            setEndDatePicker(newValue);
            resetPagination(); // ✅ Reset pagination เมื่อเปลี่ยนวันที่
        },
        [resetPagination]
    );

    const isLoading = isLoadingPendingReview || isLoadingdocumentReview || isRejectionReason;

    useEffect(() => {
        fetchSubscriptionPayment();
    }, [startDatePicker, endDatePicker]);

    useEffect(() => {
        fetchGetRejectiontReason();
    }, []);

    useEffect(() => {
        return () => {
            Object.values(clickTimeouts).forEach((timeout) => {
                clearTimeout(timeout);
            });
        };
    }, []);

    return (
        <Box height={{ xs: '100%', md: 'calc(100vh - 128px)' }} overflow="hidden">
            <Grid sx={{ height: '100%' }}>
                <Box display="flex" flexDirection="column" height="100%">
                    <Grid container spacing={1} sx={{ mb: 0, mt: 0, alignItems: 'center', gap: { xs: '5px', md: '0px' } }}>
                        <Grid item xs={12} md={6} lg={2} sx={{ p: 0 }}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DatePicker
                                    label="วันที่เริ่มต้น"
                                    value={startDatePicker}
                                    onChange={handleStartDateChange}
                                    maxDate={dayjs()}
                                    format="DD/MM/YYYY"
                                    sx={{
                                        width: '100%',
                                        padding: '0px',
                                        '& .MuiPickersOutlinedInput-root': {
                                            borderRadius: '8px',
                                            backgroundColor: 'white',
                                            height: 45
                                        }
                                    }}
                                />
                            </LocalizationProvider>
                        </Grid>
                        <Grid item xs={12} md={6} lg={2}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DatePicker
                                    label="วันที่สิ้นสุด"
                                    value={endDatePicker}
                                    onChange={handleEndDateChange}
                                    maxDate={dayjs()}
                                    format="DD/MM/YYYY"
                                    sx={{
                                        width: '100%',
                                        padding: '0px',
                                        '& .MuiPickersOutlinedInput-root': {
                                            borderRadius: '8px',
                                            backgroundColor: 'white',
                                            height: 45
                                        }
                                    }}
                                />
                            </LocalizationProvider>
                        </Grid>
                    </Grid>

                    {documentReviewList.length === 0 && !isLoading ? (
                        <Box
                            sx={{
                                pt: { xs: '10%', sm: '10%', md: '6%' },
                                '& .MuiCardMedia-img': {
                                    width: { xs: '100%', sm: '100%', md: 'auto' },
                                    height: { xs: 'auto', sm: 'auto', md: '100%' }
                                }
                            }}
                        >
                            <ListEmpty />
                        </Box>
                    ) : (
                        <Box py={1} sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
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
                                <TableContainer sx={{ flex: '1 1 auto', overflow: 'auto' }}>
                                    <Table stickyHeader sx={{ tableLayout: 'fixed' }}>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell
                                                    sx={{
                                                        width: '20%',
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        backgroundColor: 'primary.light',
                                                        color: 'white'
                                                    }}
                                                >
                                                    ชื่อ-นามสกุล
                                                </TableCell>
                                                <TableCell
                                                    sx={{
                                                        width: '20%',
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        backgroundColor: 'primary.light',
                                                        color: 'white'
                                                    }}
                                                >
                                                    ประเภทรถ
                                                </TableCell>
                                                <TableCell
                                                    sx={{
                                                        width: '20%',
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        backgroundColor: 'primary.light',
                                                        color: 'white'
                                                    }}
                                                >
                                                    วันที่สมัคร
                                                </TableCell>
                                                <TableCell
                                                    sx={{
                                                        width: '20%',
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        backgroundColor: 'primary.light',
                                                        color: 'white'
                                                    }}
                                                    colSpan={3}
                                                >
                                                    สถานะ
                                                </TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {currentItems.map((item) => {
                                                const rowState = rowStates[item.uuid] || initializeRowState(item);
                                                const membershipRenewal = item.membership_renewals?.[0];
                                                const hasZeroQuantity = membershipRenewal?.item?.quantity === 0;

                                                return (
                                                    <TableRow key={item.uuid}>
                                                        <TableCell colSpan={6} sx={{ p: 0, borderBottom: '1px solid #faf3f38f' }}>
                                                            <Accordion
                                                                expanded={expandedRows[item.uuid] || false}
                                                                onChange={(event, isExpanded) =>
                                                                    handleAccordionExpand(item.uuid, isExpanded)
                                                                }
                                                                disabled={loadingRows[item.uuid]}
                                                            >
                                                                <AccordionSummary
                                                                    expandIcon={
                                                                        loadingRows[item.uuid] ? (
                                                                            <CircularProgress size={20} />
                                                                        ) : (
                                                                            <KeyboardArrowDownIcon />
                                                                        )
                                                                    }
                                                                    sx={{ padding: 0 }}
                                                                >
                                                                    <Box
                                                                        sx={{
                                                                            display: 'flex',
                                                                            width: '100%',
                                                                            alignItems: 'center',
                                                                            padding: '0px 15px'
                                                                        }}
                                                                    >
                                                                        <Box sx={{ width: '100%' }}>
                                                                            {
                                                                                item.member_registration[0]?.member_registration_detail
                                                                                    ?.first_name_th
                                                                            }{' '}
                                                                            {
                                                                                item.member_registration[0]?.member_registration_detail
                                                                                    ?.last_name_th
                                                                            }
                                                                        </Box>
                                                                        <Box sx={{ width: '100%', padding: '0px 0px 0px 15px' }}>
                                                                            {item.member_registration[0]?.vehicle?.vehicle_type?.name_th}
                                                                        </Box>
                                                                        <Box sx={{ width: '100%', padding: '0px 0px 0px 0px' }}>
                                                                            {dayjs(item.created_at).format('DD/MM/YYYY')}
                                                                        </Box>
                                                                        <Box colSpan={2} sx={{ width: '90%' }}>
                                                                            {statusText[item?.status]}
                                                                        </Box>
                                                                        <Box sx={{ flex: 1 }} />
                                                                    </Box>
                                                                </AccordionSummary>

                                                                <AccordionDetails
                                                                    sx={{
                                                                        padding: '10px 6px 10px 0px',
                                                                        backgroundColor: '#b7d7f721',
                                                                        borderRadius: '10px',
                                                                        margin: '5px 0px 10px 0px'
                                                                    }}
                                                                >
                                                                    <Box sx={{ mb: 1 }}>
                                                                        <Box sx={{ padding: 0, mt: 0 }}>
                                                                            <Table
                                                                                size="small"
                                                                                sx={{
                                                                                    width: '100%',
                                                                                    borderCollapse: 'separate',
                                                                                    borderSpacing: '0 0px',
                                                                                    padding: '0px',
                                                                                    tableLayout: 'fixed'
                                                                                }}
                                                                            >
                                                                                <TableBody>
                                                                                    <TableRow>
                                                                                        <TableCell
                                                                                            sx={{
                                                                                                borderBottom: '0px',
                                                                                                width: '24%',
                                                                                                pl: '8px',
                                                                                                verticalAlign: 'top',
                                                                                                fontWeight: 'bold'
                                                                                            }}
                                                                                        >
                                                                                            วันที่เริ่มจอด
                                                                                        </TableCell>
                                                                                        <TableCell
                                                                                            sx={{
                                                                                                borderBottom: '0px',
                                                                                                width: '24%',
                                                                                                verticalAlign: 'top',
                                                                                                fontWeight: 'bold'
                                                                                            }}
                                                                                        >
                                                                                            จำนวนเดือน
                                                                                        </TableCell>
                                                                                        <TableCell
                                                                                            sx={{
                                                                                                borderBottom: '0px',
                                                                                                width: '26.3%',
                                                                                                verticalAlign: 'top',
                                                                                                fontWeight: 'bold'
                                                                                            }}
                                                                                        ></TableCell>
                                                                                        <TableCell
                                                                                            sx={{
                                                                                                borderBottom: '0px',
                                                                                                width: '10%',
                                                                                                verticalAlign: 'top'
                                                                                            }}
                                                                                        ></TableCell>
                                                                                        <TableCell
                                                                                            sx={{
                                                                                                borderBottom: '0px',
                                                                                                width: '20%',
                                                                                                verticalAlign: 'top',
                                                                                                fontWeight: 'bold',
                                                                                                textAlign: 'right'
                                                                                            }}
                                                                                        >
                                                                                            ยอดรวมที่ต้องชำระ
                                                                                        </TableCell>
                                                                                    </TableRow>
                                                                                    <TableRow>
                                                                                        <TableCell
                                                                                            sx={{
                                                                                                borderBottom: '0px',
                                                                                                pl: '7px',
                                                                                                verticalAlign: 'top',
                                                                                                fontWeight: 'bold',
                                                                                                width: '26%'
                                                                                            }}
                                                                                        >
                                                                                            <LocalizationProvider
                                                                                                dateAdapter={AdapterDayjs}
                                                                                            >
                                                                                                <DatePicker
                                                                                                    slotProps={{
                                                                                                        textField: {
                                                                                                            fullWidth: true,
                                                                                                            size: 'small'
                                                                                                        }
                                                                                                    }}
                                                                                                    value={
                                                                                                        isFirstRender
                                                                                                            ? dayjs(rowState.date).add(
                                                                                                                  1,
                                                                                                                  'day'
                                                                                                              )
                                                                                                            : dayjs(rowState.date)
                                                                                                    }
                                                                                                    onChange={(newValue) => {
                                                                                                        handleDateChange(
                                                                                                            item.uuid,
                                                                                                            newValue
                                                                                                        );
                                                                                                        setIsFirstRender(false); // เลือกแล้ว ให้โชว์วันจริง
                                                                                                    }}
                                                                                                    minDate={dayjs().add(1, 'day')}
                                                                                                    maxDate={dayjs().add(8, 'day')}
                                                                                                    sx={{
                                                                                                        width: '95%',
                                                                                                        backgroundColor: 'white',
                                                                                                        padding: '2px 0px',
                                                                                                        height: 'auto'
                                                                                                    }}
                                                                                                    format="DD/MM/YYYY"
                                                                                                />
                                                                                            </LocalizationProvider>
                                                                                        </TableCell>

                                                                                        <TableCell
                                                                                            sx={{
                                                                                                borderBottom: '0px',
                                                                                                verticalAlign: 'top',
                                                                                                width: '26%'
                                                                                            }}
                                                                                        >
                                                                                            <Box
                                                                                                display="flex"
                                                                                                alignItems="center"
                                                                                                border="1px solid #ccc"
                                                                                                borderRadius="8px"
                                                                                                width="100%"
                                                                                                justifyContent="space-between"
                                                                                                overflow="hidden"
                                                                                                sx={{ backgroundColor: 'white' }}
                                                                                            >
                                                                                                <IconButton
                                                                                                    onClick={() =>
                                                                                                        handleDecrement(item.uuid)
                                                                                                    }
                                                                                                    sx={{
                                                                                                        backgroundColor: '#2196f3',
                                                                                                        color: 'white',
                                                                                                        borderRadius: 0
                                                                                                    }}
                                                                                                >
                                                                                                    <RemoveIcon />
                                                                                                </IconButton>
                                                                                                <Typography variant="body1">
                                                                                                    {rowState.value}
                                                                                                </Typography>
                                                                                                <IconButton
                                                                                                    onClick={() =>
                                                                                                        handleIncrement(item.uuid)
                                                                                                    }
                                                                                                    sx={{
                                                                                                        backgroundColor: '#2196f3',
                                                                                                        color: 'white',
                                                                                                        borderRadius: 0
                                                                                                    }}
                                                                                                >
                                                                                                    <AddIcon />
                                                                                                </IconButton>
                                                                                            </Box>
                                                                                        </TableCell>

                                                                                        <TableCell
                                                                                            sx={{
                                                                                                borderBottom: '0px',
                                                                                                width: '26.3%'
                                                                                            }}
                                                                                        ></TableCell>
                                                                                        <TableCell
                                                                                            sx={{
                                                                                                borderBottom: '0px',
                                                                                                width: '10%'
                                                                                            }}
                                                                                        ></TableCell>

                                                                                        <TableCell
                                                                                            sx={{
                                                                                                borderBottom: '0px',
                                                                                                verticalAlign: 'middle',
                                                                                                fontWeight: 'bold',
                                                                                                fontSize: '1rem',
                                                                                                textAlign: 'right',
                                                                                                width: '11.7%'
                                                                                            }}
                                                                                        >
                                                                                            {rowState.loadingCalculation
                                                                                                ? 'กำลังคำนวณ...'
                                                                                                : rowState.calculationData
                                                                                                  ? `${rowState.calculationData.amount_include_vat.toLocaleString()} บาท`
                                                                                                  : hasZeroQuantity
                                                                                                    ? `${rowState.totalAmount.toLocaleString()} บาท`
                                                                                                    : membershipRenewal?.item
                                                                                                            ?.amount_include_vat
                                                                                                      ? `${(membershipRenewal.item.amount_include_vat || 1).toLocaleString()} บาท`
                                                                                                      : '1 บาท'}
                                                                                        </TableCell>
                                                                                    </TableRow>
                                                                                </TableBody>
                                                                            </Table>
                                                                        </Box>
                                                                    </Box>
                                                                    <Stack
                                                                        direction="row"
                                                                        spacing={1}
                                                                        justifyContent="flex-end"
                                                                        sx={{ mt: 1 }}
                                                                    >
                                                                        <Button
                                                                            variant="outlined"
                                                                            size="small"
                                                                            onClick={() => handleQRPayment(item.uuid)}
                                                                        >
                                                                            ชำระด้วยพร้อมเพย์
                                                                        </Button>
                                                                        <Button
                                                                            variant="outlined"
                                                                            size="small"
                                                                            onClick={() => handleCashPayment(item.uuid)}
                                                                        >
                                                                            ชำระด้วยเงินสด
                                                                        </Button>
                                                                    </Stack>
                                                                </AccordionDetails>
                                                            </Accordion>
                                                        </TableCell>
                                                    </TableRow>
                                                );
                                            })}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </Paper>
                        </Box>
                    )}

                    {/* ✅ Backend Pagination */}
                    {total > 0 && (
                        <Box display="flex" justifyContent="center" alignItems="center" sx={{ mt: 2 }}>
                            <Pagination
                                count={Math.ceil(total / limit)}
                                page={page}
                                onChange={handlePageChange}
                                color="primary"
                                sx={{
                                    '& .MuiPaginationItem-root.Mui-selected': { backgroundColor: '#0e215a' }
                                }}
                            />
                            {/* <Typography variant="body2" sx={{ ml: 2 }}>
                                แสดง {(page - 1) * limit + 1}-{Math.min(page * limit, total)} จากทั้งหมด {total} รายการ
                            </Typography> */}
                        </Box>
                    )}
                </Box>
            </Grid>

            {/* Cash Payment Dialog */}
            <Dialog
                open={cashPaymentDialog.isOpen}
                onClose={handleCloseCashPaymentDialog}
                maxWidth={false}
                PaperProps={{
                    sx: {
                        p: 0,
                        width: '400px',
                        maxWidth: '90vw'
                    }
                }}
            >
                <DialogTitle sx={{ backgroundColor: '#0e215a', color: 'white' }}>💰 ชำระเงินสด</DialogTitle>
                <DialogContent sx={{ mt: 4, p: 0 }}>
                    <Box sx={{ textAlign: 'center', py: 2 }}>
                        <Typography variant="h6" gutterBottom>
                            {cashPaymentDialog.memberName}
                        </Typography>
                        <Typography variant="h4" color="primary" fontWeight="bold" gutterBottom>
                            {cashPaymentDialog.amount.toLocaleString()} บาท
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            ยืนยันการชำระเงินด้วยเงินสด
                        </Typography>
                    </Box>
                </DialogContent>
                <DialogActions sx={{ p: 3, gap: 0 }}>
                    <Button onClick={handleCloseCashPaymentDialog} variant="outlined" disabled={cashPaymentDialog.loading}>
                        ยกเลิก
                    </Button>
                    <Button
                        onClick={handleConfirmCashPayment}
                        variant="contained"
                        disabled={cashPaymentDialog.loading}
                        sx={{ minWidth: 100, backgroundColor: '#0e215a' }}
                    >
                        {cashPaymentDialog.loading ? 'กำลังดำเนินการ...' : 'ยืนยันชำระเงิน'}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* QR Payment Dialog */}
            <Dialog
                open={qrPaymentDialog.isOpen}
                onClose={handleCloseQRPaymentDialog}
                maxWidth={false}
                PaperProps={{
                    sx: {
                        p: 0,
                        width: '400px',
                        maxWidth: '90vw'
                    }
                }}
            >
                <DialogTitle sx={{ backgroundColor: '#0e215a', textAlign: 'center' }}>
                    <Box
                        component="img"
                        src={thaiQr}
                        sx={{
                            height: 40,
                            width: 'auto',
                            display: 'block',
                            margin: '0 auto'
                        }}
                    />
                </DialogTitle>
                <DialogContent sx={{ mt: 2, p: 0 }}>
                    <Box sx={{ textAlign: 'center', py: 0 }}>
                        <Box
                            component="img"
                            src={promptPay}
                            sx={{
                                height: 40,
                                width: 'auto',
                                display: 'block',
                                margin: '0 auto',
                                mb: 1
                            }}
                        />
                        {qrPaymentDialog.qrCode && (
                            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <Box
                                    sx={{
                                        p: 2,
                                        backgroundColor: 'white',
                                        borderRadius: 2,
                                        border: '1px solid #ddd',
                                        my: 1
                                    }}
                                >
                                    <QRCode
                                        value={qrPaymentDialog.qrCode}
                                        sx={{
                                            width: { xs: 200, sm: 250, md: 300 },
                                            height: { xs: 200, sm: 250, md: 300 }
                                        }}
                                    />
                                </Box>

                                <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                                    อ้างอิง: {qrPaymentDialog.orderRef}
                                </Typography>

                                <Box
                                    sx={{
                                        backgroundColor: '#0e215a',
                                        color: 'white',
                                        width: '100%',
                                        py: 1,
                                        mt: 5
                                    }}
                                >
                                    <Typography variant="body2" sx={{ mb: 1, color: 'white' }}>
                                        สแกน QR Code เพื่อชำระเงิน
                                    </Typography>
                                    <Typography variant="h4" fontWeight="regular" sx={{ color: 'white' }}>
                                        ยอดชำระ {qrPaymentDialog.amount.toLocaleString()} บาท
                                    </Typography>
                                </Box>
                            </Box>
                        )}
                    </Box>
                </DialogContent>
            </Dialog>

            {/* Dialogs */}
            <ImageDialog isOpen={isOpenImageDialog} url={srcImageDialog} onClose={closeImageDialog} />
            <GradientCircularProgressDialog isLoading={isLoading} />
            <WarningDialog
                isOpen={isOpenWarningDialog}
                title={titleWarningDialog}
                content={contentWarningDialog}
                onClose={closeWarningDialog}
            />
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default observer(PendingSubscriptionPayments);
