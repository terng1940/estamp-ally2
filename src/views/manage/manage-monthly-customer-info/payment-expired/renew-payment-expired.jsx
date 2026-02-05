import React, { useEffect, useState } from 'react';

import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { observer } from 'mobx-react-lite';
import { useStores } from 'contexts/StoreContext';
import { EditPaymentExpiredDto } from 'dto/pending-payment-expired/EditPaymentExpiredDto';

import dayjs from 'dayjs';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

import 'dayjs/locale/th';
dayjs.locale('th');

function RenewPaymentExpired(props) {
    const { editPaymentExpiredApiStore } = useStores();
    const { refresh, record } = props;
    const today = dayjs();
    const firstSelectableDate = today.add(1, 'day').startOf('day');
    const lastSelectableDate = today.add(7, 'day').endOf('day');
    const [expiryDate, setExpiryDate] = useState(firstSelectableDate);
    const [openDialog, setOpenDialog] = useState(false);

    const [snackbarState, setSnackbarState] = useState({
        open: false,
        message: '',
        severity: 'success' // 'success' | 'error' | 'warning' | 'info'
    });

    const handleOpenConfirm = () => {
        setOpenDialog(true);
    };

    const handleCloseConfirm = () => {
        setOpenDialog(false);
    };

    const handleCloseSnackbar = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setSnackbarState({ ...snackbarState, open: false });
    };

    const handleSubmit = async () => {
        const body = new EditPaymentExpiredDto({
            memberUuid: record.memberUuid,
            expiryDate: expiryDate.format('YYYY-MM-DD')
        });
        const result = await editPaymentExpiredApiStore.handleEditPaymentExpiredService(body);
        const { error, response } = result;
        if (error) {
            setSnackbarState({
                open: true,
                message: error?.message || 'เกิดข้อผิดพลาด ไม่สามารถบันทึกข้อมูลได้',
                severity: 'error'
            });
            return;
        }

        setSnackbarState({
            open: true,
            message: 'บันทึกข้อมูลสำเร็จ',
            severity: 'success'
        });

        handleCloseConfirm();
        if (refresh) refresh();
    };

    return (
        <Stack>
            <Grid container alignItems="center" spacing={2}>
                <Grid item>เปลี่ยนวันหมดอายุการชำระ</Grid>
                <Grid item>
                    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="th">
                        <DatePicker
                            slotProps={{
                                textField: {
                                    fullWidth: true,
                                    size: 'small'
                                }
                            }}
                            value={expiryDate}
                            onChange={(value) => {
                                setExpiryDate(value);
                            }}
                            minDate={firstSelectableDate}
                            maxDate={lastSelectableDate}
                            sx={{
                                width: 240,
                                backgroundColor: 'white'
                            }}
                            format="DD/MM/YYYY"
                        />
                    </LocalizationProvider>
                </Grid>

                <Grid item xs />

                <Grid item>
                    <Button
                        variant="contained"
                        size="small"
                        sx={{
                            bgcolor: '#0e215a',
                            color: '#fff',
                            '&:hover': { bgcolor: '#0e215a' },
                            minWidth: 100
                        }}
                        onClick={handleOpenConfirm}
                    >
                        ยืนยัน
                    </Button>
                </Grid>
            </Grid>
            <Dialog
                open={openDialog}
                onClose={handleCloseConfirm}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                maxWidth="xs"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title" sx={{ fontSize: '1.3rem', fontWeight: 'bold' }}>
                    {'ยืนยันการเปลี่ยนแปลง'}
                </DialogTitle>
                <DialogContent
                    sx={{
                        fontSize: '1rem',
                        color: '#555',
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    <Box
                        sx={{
                            backgroundColor: '#f5f5f5',
                            borderRadius: '8px',
                            padding: '10px 0px 10px 10px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 1
                        }}
                    >
                        <Box sx={{ display: 'flex', gap: '5px' }}>
                            <Box sx={{ fontWeight: 'bold' }}>ชื่อผู้สมัคร:</Box>
                            <Box>{record?.name || '-'}</Box>
                        </Box>
                        <Box sx={{ display: 'flex', gap: '5px' }}>
                            <Box sx={{ fontWeight: 'bold' }}>วันหมดอายุการชำระใหม่:</Box>
                            <Box>{expiryDate?.format('DD/MM/YYYY')}</Box>
                        </Box>
                    </Box>
                </DialogContent>
                <DialogActions sx={{ p: 2, pt: 0 }}>
                    <Button
                        onClick={handleCloseConfirm}
                        sx={{
                            backgroundColor: '#d32f2f',
                            '&:hover': { backgroundColor: '#b71c1c' }
                        }}
                        variant="contained"
                    >
                        ยกเลิก
                    </Button>
                    <Button
                        onClick={handleSubmit}
                        variant="contained"
                        autoFocus
                        sx={{
                            backgroundColor: '#34d32fff',
                            '&:hover': { backgroundColor: '#34d32fc0' }
                        }}
                    >
                        ยืนยัน
                    </Button>
                </DialogActions>
            </Dialog>
            <Snackbar
                open={snackbarState.open}
                autoHideDuration={5000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbarState.severity} sx={{ width: '100%' }} variant="filled">
                    {snackbarState.message}
                </Alert>
            </Snackbar>
        </Stack>
    );
}

RenewPaymentExpired.propTypes = {
    refresh: PropTypes.func,
    record: PropTypes.shape({
        expireDate: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
        name: PropTypes.string,
        memberUuid: PropTypes.string
    }).isRequired
};
export default observer(RenewPaymentExpired);
