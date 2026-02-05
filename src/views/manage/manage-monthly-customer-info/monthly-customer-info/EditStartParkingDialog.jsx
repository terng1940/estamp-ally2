import React from 'react';
import PropTypes from 'prop-types';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';

import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import 'dayjs/locale/th';

function EditStartParkingDialog({ open, onClose, onConfirm, selectedDate, onDateChange, minDate, maxDate }) {
    return (
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
            <DialogTitle sx={{ fontSize: '1.3rem', fontWeight: 'bold' }}>ยืนยันการแก้ไขวันที่เริ่มจอด</DialogTitle>

            <DialogContent
                sx={{
                    fontSize: '1rem',
                    color: '#555',
                    display: 'flex',
                    flexDirection: 'column',
                    pt: 2
                }}
            >
                <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="th">
                    <DatePicker
                        slotProps={{
                            textField: {
                                fullWidth: true,
                                size: 'small'
                            }
                        }}
                        value={selectedDate}
                        onChange={onDateChange}
                        minDate={minDate}
                        maxDate={maxDate}
                        sx={{
                            width: '100%',
                            backgroundColor: 'white'
                        }}
                        format="DD/MM/YYYY"
                    />
                </LocalizationProvider>
            </DialogContent>

            <DialogActions sx={{ justifyContent: 'end' }}>
                <Button
                    variant="contained"
                    onClick={onClose}
                    sx={{
                        backgroundColor: '#d32f2f',
                        '&:hover': { backgroundColor: '#b71c1c' }
                    }}
                >
                    ยกเลิก
                </Button>

                <Button
                    variant="contained"
                    sx={{
                        backgroundColor: '#34d32fff',
                        '&:hover': { backgroundColor: '#34d32fc0' }
                    }}
                    onClick={onConfirm}
                >
                    ยืนยัน
                </Button>
            </DialogActions>
        </Dialog>
    );
}

EditStartParkingDialog.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onConfirm: PropTypes.func.isRequired,
    selectedDate: PropTypes.object,
    onDateChange: PropTypes.func.isRequired,
    minDate: PropTypes.object,
    maxDate: PropTypes.object
};

export default EditStartParkingDialog;
