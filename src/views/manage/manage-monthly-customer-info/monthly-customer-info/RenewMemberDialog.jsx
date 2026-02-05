import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

import { observer } from 'mobx-react-lite';
import { useStores } from 'contexts/StoreContext';

import dayjs from 'dayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Typography from '@mui/material/Typography';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

import { MonthlyFeeDto } from 'dto/pending-subscription-payments/MonthlyFeeDto';
import { CalculationMonthlyDto } from 'dto/pending-subscription-payments/CalculationMonthlyDto';
import { PaymentQRDto } from 'dto/pending-subscription-payments/PaymentQRDto';
import { PaymentCashDto } from 'dto/pending-subscription-payments/PaymentCashDto';
import { PaymentCreditCardDto } from 'dto/pending-subscription-payments/PaymentCreditCardDto';
import { RenewMemberDto } from 'dto/monthly-docment/RenewMemberDto';

import { useConfirmDialog } from 'hooks/useConfirmDialog';
import { useQrPromptPayDialog } from 'hooks/useQrPromptPayDialog';
import { formatDateV1, delay } from 'utils/util';
import { getParkUuid } from 'utils/crypto';
import 'dayjs/locale/th';
dayjs.locale('th');

function RenewMemberDialog({ open, onClose, record, refresh }) {
    const parkCode = getParkUuid();
    const parkUuid = parkCode;
    const memberUuid = record?.uuid;
    const expiresDate = record?.expires_date;

    const {
        calculationMonthlyFeeApiStore,
        monthlyFeeApiStore,
        paymentQRApiStore,
        paymentCashApiStore,
        paymentCreditCardApiStore,
        monthlyCustomerStateStore,
        renewMemberApiStore
    } = useStores();

    const { confirmDialog, confirmDialogcomponent } = useConfirmDialog();
    const { openQrPromptPayDialog, qrPromptPayDialogComponent } = useQrPromptPayDialog();

    const today = dayjs().startOf('day');
    const expiry = expiresDate ? dayjs(expiresDate).startOf('day') : null;
    const isExpired = expiry ? today.isAfter(expiry) : true;

    const minDate = isExpired ? today : expiry.add(1, 'day').startOf('day');

    const maxDate = minDate.add(6, 'day').endOf('day');

    const [startDate, setStartDate] = useState(minDate);
    const [months, setMonths] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [monthlyFee, setMonthlyFee] = useState({});

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success'
    });

    // const isExpireOrNearExpire = (expiresDate) => {
    //     if (!expiresDate) return false;
    //     const now = new Date();
    //     const expiry = new Date(expiresDate);
    //     const sevenDaysFromNow = new Date();
    //     sevenDaysFromNow.setDate(now.getDate() + 7);
    //     return now > expiry || (now <= sevenDaysFromNow && sevenDaysFromNow >= expiry);
    // };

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
        if (!error) {
            setMonthlyFee(response?.data ?? {});
        }
        setIsLoading(false);
    };

    const getOrderMember = async () => {
        const bodyReMember = new RenewMemberDto({
            memberUuid: memberUuid,
            customerTypeCode: 'MEMBER',
            vehicleTypeCode: 'CAR',
            itemMasterCode: 'pa24010003'
        });
        const resultRenewMember = await renewMemberApiStore.handleRenewMemberApiStore(bodyReMember);
        const { error, response } = resultRenewMember;
        if (error) throw new Error('ไม่ได้รับข้อมูลการคำนวณ');
        return response?.data?.uuid;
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
        return response?.data;
    };

    const handleQrPayment = async () => {
        try {
            monthlyCustomerStateStore.updateIsLoading(true);
            const orderUuid = await getOrderMember();
            const calRes = await calculationMonthlyFee(orderUuid);
            const qrBody = new PaymentQRDto({ orderUuid });
            const res = await paymentQRApiStore.handlePaymentQRService(qrBody);
            const qrResData = res?.response?.data;
            openQrPromptPayDialog({
                qrCode: qrResData.payment_qr_code,
                amount: calRes.amount_include_vat,
                qrRef: qrResData.order_ref
            });
        } catch (e) {
            setSnackbar({ open: true, message: e.message, severity: 'error' });
        } finally {
            monthlyCustomerStateStore.updateIsLoading(false);
        }
    };

    const handleCashPayment = async () => {
        try {
            monthlyCustomerStateStore.updateIsLoading(true);
            const orderUuid = await getOrderMember();
            const calRes = await calculationMonthlyFee(orderUuid);
            const ok = await confirmDialog({
                title: 'ยืนยันการชำระด้วยเงินสด',
                content: 'ต้องการดำเนินการต่อหรือไม่?',
                amount: calRes.amount_include_vat
            });
            if (!ok) return;

            const cashBody = new PaymentCashDto({
                orderUuid,
                orderRef: calRes.order_ref,
                amountPaid: calRes.amount_include_vat,
                deviceName: 'ALLY'
            });
            await paymentCashApiStore.handlePaymentCashService(cashBody);
            setSnackbar({ open: true, message: 'ชำระเงินสำเร็จ', severity: 'success' });
            await delay(2000);
            refresh?.();
            onClose();
        } catch (e) {
            setSnackbar({ open: true, message: e.message, severity: 'error' });
        } finally {
            monthlyCustomerStateStore.updateIsLoading(false);
        }
    };

    const handleCreditCardPayment = async () => {
        try {
            monthlyCustomerStateStore.updateIsLoading(true);
            const orderUuid = await getOrderMember();
            const calRes = await calculationMonthlyFee(orderUuid);
            const ok = await confirmDialog({
                title: 'ยืนยันการชำระด้วยบัตรเครดิต',
                content: 'ต้องการดำเนินการต่อหรือไม่?',
                amount: calRes.amount_include_vat
            });
            if (!ok) return;

            const cashBody = new PaymentCreditCardDto({
                orderUuid,
                orderRef: calRes.order_ref,
                amountPaid: calRes.amount_include_vat,
                deviceName: 'ALLY'
            });
            await paymentCreditCardApiStore.handlePaymentCreditCardService(cashBody);
            setSnackbar({ open: true, message: 'ชำระเงินสำเร็จ', severity: 'success' });
            await delay(2000);
            refresh?.();
            onClose();
        } catch (e) {
            setSnackbar({ open: true, message: e.message, severity: 'error' });
        } finally {
            monthlyCustomerStateStore.updateIsLoading(false);
        }
    };

    useEffect(() => {
        if (open) fetchMonthlyFee(months);
    }, [open, months]);

    const amountfee = monthlyFee?.amount_include_vat?.toLocaleString('th-TH') ?? '-';

    return (
        <>
            {record && (
                <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
                    <DialogTitle sx={{ fontSize: '1.3rem', fontWeight: 'bold' }}>อนุมัติต่ออายุสมาชิก</DialogTitle>
                    <DialogContent dividers>
                        <Grid container spacing={2} alignItems="center">
                            <Grid item xs={4}>
                                วันที่เริ่มจอด
                            </Grid>
                            <Grid item xs={4}>
                                จำนวนเดือน
                            </Grid>
                        </Grid>
                        <Grid container spacing={2} alignItems="center">
                            <Grid item xs={4}>
                                <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="th">
                                    <DatePicker
                                        slotProps={{ textField: { fullWidth: true, size: 'small' } }}
                                        value={startDate}
                                        minDate={minDate}
                                        maxDate={maxDate}
                                        onChange={(value) => setStartDate(value)}
                                        format="DD/MM/YYYY"
                                    />
                                </LocalizationProvider>
                            </Grid>
                            <Grid item xs={4}>
                                <Box
                                    display="flex"
                                    alignItems="center"
                                    border="1px solid #ccc"
                                    borderRadius="8px"
                                    justifyContent="space-between"
                                    overflow="hidden"
                                    sx={{ backgroundColor: 'white' }}
                                >
                                    <IconButton onClick={() => months > 1 && setMonths(months - 1)}>
                                        <RemoveIcon />
                                    </IconButton>
                                    <Typography>{months}</Typography>
                                    <IconButton onClick={() => months < 6 && setMonths(months + 1)}>
                                        <AddIcon />
                                    </IconButton>
                                </Box>
                            </Grid>
                            <Grid item xs={4}>
                                <Typography component="span" variant="h3" sx={{ display: 'block', textAlign: 'right' }}>
                                    {isLoading ? '...' : `${amountfee} บาท`}
                                </Typography>
                            </Grid>
                        </Grid>
                    </DialogContent>

                    <DialogActions sx={{ pr: 3, pb: 2 }}>
                        <Button
                            variant="contained"
                            sx={{ bgcolor: '#0e215a', color: '#fff', '&:hover': { bgcolor: '#0e215a' } }}
                            onClick={handleQrPayment}
                        >
                            ชำระด้วยพร้อมเพย์
                        </Button>
                        <Button
                            variant="contained"
                            sx={{ bgcolor: '#2E7D32', color: '#fff', '&:hover': { bgcolor: '#1B5E20' } }}
                            onClick={handleCashPayment}
                        >
                            ชำระด้วยเงินสด
                        </Button>
                        <Button
                            variant="contained"
                            sx={{ bgcolor: '#ED6C02', color: '#fff', '&:hover': { bgcolor: '#E65100' } }}
                            onClick={handleCreditCardPayment}
                        >
                            ชำระด้วยบัตรเครดิต
                        </Button>
                    </DialogActions>

                    {confirmDialogcomponent}
                    {qrPromptPayDialogComponent}
                    <Snackbar open={snackbar.open} autoHideDuration={6000} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
                        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
                            {snackbar.message}
                        </Alert>
                    </Snackbar>
                </Dialog>
            )}
        </>
    );
}

RenewMemberDialog.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    record: PropTypes.object.isRequired,
    refresh: PropTypes.func.isRequired
};

export default observer(RenewMemberDialog);
