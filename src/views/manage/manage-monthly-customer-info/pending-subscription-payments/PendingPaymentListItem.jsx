import React, { useEffect, useState } from 'react';

import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { MonthlyFeeDto } from 'dto/pending-subscription-payments/MonthlyFeeDto';
import { useStores } from 'contexts/StoreContext';
import { observer } from 'mobx-react-lite';

import dayjs from 'dayjs';
import PropTypes from 'prop-types';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

import styles from './PendingPaymentListItem.module.scss';
import { useConfirmDialog } from 'hooks/useConfirmDialog';
import { delay, formatDateV1 } from 'utils/util';
import { MemberUuidDto as OrderMemberDto } from 'dto/pending-subscription-payments/OrderMemberDto';
import { CalculationMonthlyDto } from 'dto/pending-subscription-payments/CalculationMonthlyDto';
import { PaymentQRDto } from 'dto/pending-subscription-payments/PaymentQRDto';
import { useQrPromptPayDialog } from 'hooks/useQrPromptPayDialog';
import { PaymentCashDto } from 'dto/pending-subscription-payments/PaymentCashDto';
import { PaymentCreditCardDto } from 'dto/pending-subscription-payments/PaymentCreditCardDto';
import 'dayjs/locale/th';
dayjs.locale('th');

function PendingPaymentListItem(props) {
    const { refresh, record } = props;
    const parkUuid = record?.parkUuid;
    const memberUuid = record?.memberUuid;

    const { calculationMonthlyFeeApiStore, monthlyFeeApiStore, orderMemberApiStore, paymentQRApiStore } = useStores();
    const { paymentCashApiStore, paymentCreditCardApiStore } = useStores();
    const { pendingSubscriptionPaymentsStateStore } = useStores();
    const { confirmDialog, confirmDialogcomponent } = useConfirmDialog();
    const { openQrPromptPayDialog, qrPromptPayDialogComponent } = useQrPromptPayDialog();

    const minDate = dayjs().add(0, 'day').startOf('day');
    const maxDate = dayjs().add(6, 'day').endOf('day');
    const [startDate, setStartDate] = useState(minDate);
    const [months, setMonths] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [monthlyFee, setMonthlyFee] = useState({});

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success' // 'success' | 'error' | 'warning' | 'info'
    });

    const fetchMonthlyFee = async (quantity) => {
        setIsLoading(true);
        const body = new MonthlyFeeDto({
            park_uuid: parkUuid,
            member_uuid: memberUuid,
            customer_type_code: 'MEMBER',
            vehicle_type_code: 'CAR',
            quantity: quantity
        });
        const result = await monthlyFeeApiStore.handleMonthlyFeeService(body);
        const { error, response } = result;
        if (error) {
            return;
        }
        const resData = response?.data;
        setMonthlyFee(resData);
        setIsLoading(false);
    };

    const getOrderMember = async () => {
        const body = new OrderMemberDto({
            member_uuid: memberUuid,
            item_master_code: 'pa24010003'
        });
        const result = await orderMemberApiStore.handleOrderMemberService(body);
        const { error, response } = result;
        if (error) {
            return;
        }
        const resData = response?.data;
        const orderUuid = resData.uuid;
        if (!orderUuid) throw new Error('ไม่ได้รับข้อมูลการคำนวณ');
        return orderUuid;
    };
    const calculationMonthlyFee = async (orderUuid) => {
        const body = new CalculationMonthlyDto({
            orderUuid: orderUuid,
            startDate: formatDateV1(startDate),
            durationMonth: months
        });
        const result = await calculationMonthlyFeeApiStore.handleCalculationMonthlyFeeService(body);
        const { error, response } = result;
        if (error) throw new Error('คำนวณยอดเงินล้มเหลว');
        const resData = response?.data;
        if (!resData) throw new Error('ไม่ได้รับข้อมูลการคำนวณ');
        return resData;
    };

    const handleQrPayment = async () => {
        try {
            pendingSubscriptionPaymentsStateStore.updateIsLoading(true);
            const orderUuid = await getOrderMember();
            const calResData = await calculationMonthlyFee(orderUuid);
            const amount = calResData.amount_include_vat || 0;

            const qrBody = new PaymentQRDto({
                orderUuid: orderUuid
            });
            const result = await paymentQRApiStore.handlePaymentQRService(qrBody);
            const { error, response } = result;
            if (error) throw new Error('สร้าง QR Code ล้มเหลว');
            const qrResData = response?.data;

            openQrPromptPayDialog({
                qrCode: qrResData.payment_qr_code,
                amount: amount,
                qrRef: qrResData.order_ref
            });

            pendingSubscriptionPaymentsStateStore.updateIsLoading(false);
        } catch (e) {
            setSnackbar({ open: true, message: e.message || 'เกิดข้อผิดพลาด', severity: 'error' });
        } finally {
            pendingSubscriptionPaymentsStateStore.updateIsLoading(false);
        }
    };

    const handleCashPayment = async () => {
        try {
            pendingSubscriptionPaymentsStateStore.updateIsLoading(true);
            const orderUuid = await getOrderMember();
            const calResData = await calculationMonthlyFee(orderUuid);
            const amount = calResData.amount_include_vat || 0;
            const orderRef = calResData.order_ref;

            const ok = await confirmDialog({
                title: 'ยืนยันการชำระด้วยเงินสด',
                content: 'ต้องการดำเนินการต่อหรือไม่?',
                amount: amount,
                confirmText: 'ยืนยันชำระเงิน',
                cancelText: 'ยกเลิก'
            });
            if (!ok) return;

            const body = new PaymentCashDto({
                orderUuid: orderUuid,
                orderRef: orderRef,
                amountPaid: amount,
                deviceName: 'ALLY'
            });
            const result = await paymentCashApiStore.handlePaymentCashService(body);
            const { error, response } = result;
            if (error) throw new Error(error.message || 'การชำระเงินล้มเหลว');
            const resData = response?.data;
            if (!resData) throw new Error('การชำระเงินไม่สำเร็จ');

            setSnackbar({
                open: true,
                message: 'ชำระเงินสำเร็จเรียบร้อยแล้ว',
                severity: 'success'
            });
            await delay(2000);
            pendingSubscriptionPaymentsStateStore.updateIsLoading?.(false);
            refresh?.();
        } catch (e) {
            setSnackbar({ open: true, message: e.message || 'เกิดข้อผิดพลาด', severity: 'error' });
        } finally {
            pendingSubscriptionPaymentsStateStore.updateIsLoading(false);
        }
    };

    const handleCreditCardPayment = async () => {
        try {
            pendingSubscriptionPaymentsStateStore.updateIsLoading(true);
            const orderUuid = await getOrderMember();
            const calResData = await calculationMonthlyFee(orderUuid);
            const amount = calResData.amount_include_vat || 0;
            const orderRef = calResData.order_ref;

            const ok = await confirmDialog({
                title: 'ยืนยันการชำระด้วยบัตรเครดิต',
                content: 'ต้องการดำเนินการต่อหรือไม่?',
                amount: amount,
                confirmText: 'ยืนยันชำระเงิน',
                cancelText: 'ยกเลิก'
            });
            if (!ok) return;

            const body = new PaymentCreditCardDto({
                orderUuid: orderUuid,
                orderRef: orderRef,
                amountPaid: amount,
                deviceName: 'ALLY'
            });
            const result = await paymentCreditCardApiStore.handlePaymentCreditCardService(body);
            const { error, response } = result;
            if (error) throw new Error(error.message || 'การชำระเงินล้มเหลว');
            const resData = response?.data;
            if (!resData) throw new Error('การชำระเงินไม่สำเร็จ');

            setSnackbar({
                open: true,
                message: 'ชำระเงินสำเร็จเรียบร้อยแล้ว',
                severity: 'success'
            });
            await delay(2000);
            pendingSubscriptionPaymentsStateStore.updateIsLoading?.(false);
            refresh?.();
        } catch (e) {
            setSnackbar({ open: true, message: e.message || 'เกิดข้อผิดพลาด', severity: 'error' });
        } finally {
            pendingSubscriptionPaymentsStateStore.updateIsLoading?.(false);
        }
    };

    useEffect(() => {
        fetchMonthlyFee(months);
    }, [months]);

    const amountfee = monthlyFee?.amount_include_vat?.toLocaleString('th-TH');

    return (
        <Stack>
            <Grid container alignItems="center">
                <Grid container spacing={2} alignItems="center">
                    <Grid item xs={2}>
                        วันที่เริ่มจอด
                    </Grid>
                    <Grid item xs={2}>
                        จำนวนเดือน
                    </Grid>
                </Grid>
                <Grid item xs={2} sx={{ display: { xs: 'none', sm: 'block' } }}>
                    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="th">
                        <DatePicker
                            slotProps={{
                                textField: {
                                    fullWidth: true,
                                    size: 'small'
                                }
                            }}
                            value={startDate}
                            onChange={(value) => {
                                setStartDate(value);
                            }}
                            minDate={minDate}
                            maxDate={maxDate}
                            sx={{
                                width: '95%',
                                backgroundColor: 'white',
                                padding: '2px 0px',
                                height: 'auto'
                            }}
                            format="DD/MM/YYYY"
                        />
                    </LocalizationProvider>
                </Grid>
                <Grid item xs={2} sx={{ display: { xs: 'none', sm: 'block' } }}>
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
                            onClick={() => {
                                const num = months - 1;
                                if (num > 0) {
                                    setMonths(num);
                                }
                            }}
                            sx={{
                                backgroundColor: '#0e215a',
                                '&:hover': {
                                    backgroundColor: '#1a2f7ae8'
                                },
                                color: 'white',
                                borderRadius: 0
                            }}
                        >
                            <RemoveIcon />
                        </IconButton>
                        <Typography variant="body1">{months}</Typography>
                        <IconButton
                            onClick={() => {
                                const num = months + 1;
                                if (num <= 6) {
                                    setMonths(num);
                                }
                            }}
                            sx={{
                                backgroundColor: '#0e215a',
                                '&:hover': {
                                    backgroundColor: '#1a2f7ae8'
                                },
                                color: 'white',
                                borderRadius: 0
                            }}
                        >
                            <AddIcon />
                        </IconButton>
                    </Box>
                </Grid>
                <Grid item xs={8} sx={{ display: { xs: 'none', sm: 'block' } }}>
                    <Typography
                        className={styles.textTypography}
                        component="span"
                        variant="h3"
                        sx={{ display: 'block', textAlign: 'right' }}
                    >
                        {!isLoading ? (`${amountfee} บาท` ?? '-') : '...'}
                    </Typography>
                </Grid>
            </Grid>
            <Box>
                <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ mt: 1 }}>
                    <Button
                        variant="contained"
                        size="small"
                        sx={{ bgcolor: '#0e215a', color: '#fff', '&:hover': { bgcolor: '#0e215a' } }}
                        onClick={() => handleQrPayment()}
                    >
                        ชำระด้วยพร้อมเพย์
                    </Button>
                    <Button
                        variant="contained"
                        size="small"
                        sx={{ bgcolor: '#2E7D32', color: '#fff', '&:hover': { bgcolor: '#1B5E20' } }}
                        onClick={() => handleCashPayment()}
                    >
                        ชำระด้วยเงินสด
                    </Button>
                    <Button
                        variant="contained"
                        size="small"
                        sx={{ bgcolor: '#ED6C02', color: '#fff', '&:hover': { bgcolor: '#E65100' } }}
                        onClick={() => handleCreditCardPayment()}
                    >
                        ชำระด้วยบัตรเครดิต
                    </Button>
                </Stack>
            </Box>
            {confirmDialogcomponent}
            {qrPromptPayDialogComponent}
            <Snackbar open={snackbar.open} autoHideDuration={6000} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
                <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Stack>
    );
}

PendingPaymentListItem.propTypes = {
    refresh: PropTypes.func.isRequired,
    record: PropTypes.shape({
        parkUuid: PropTypes.string,
        memberUuid: PropTypes.string
    }).isRequired
};
export default observer(PendingPaymentListItem);
