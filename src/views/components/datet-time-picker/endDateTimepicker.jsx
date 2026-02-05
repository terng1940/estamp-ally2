import React, { useState } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/th';
import TextField from '@mui/material/TextField';
import Popover from '@mui/material/Popover';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

dayjs.locale('th');

const EndDateTimePicker = ({
    label = 'วันที่สิ้นสุด',
    value,
    onChange,
    minDateTime,
    maxDateTime,
    format = 'DD/MM/YYYY HH:mm',
    ...props
}) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const [tempValue, setTempValue] = useState(value || dayjs());

    const open = Boolean(anchorEl);

    const handleOpen = (event) => setAnchorEl(event.currentTarget);
    const handleClose = () => setAnchorEl(null);

    const handleConfirm = () => {
        if (onChange) {
            const fixedValue = tempValue.second(59).millisecond(999);
            onChange(fixedValue);
        }
        handleClose();
    };

    const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
    const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));

    const handleDateChange = (newDate) => {
        const merged = tempValue.year(newDate.year()).month(newDate.month()).date(newDate.date());

        if (minDateTime && merged.isBefore(minDateTime)) return;
        if (maxDateTime && merged.isAfter(maxDateTime)) return;
        setTempValue(merged);
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="th">
            <TextField
                fullWidth
                label={label}
                value={tempValue ? tempValue.format(format) : ''}
                onClick={handleOpen}
                sx={{
                    '& .MuiOutlinedInput-input': { padding: '12px 14px', backgroundColor: 'white' }
                }}
                InputProps={{
                    readOnly: true,
                    sx: {
                        '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                            backgroundColor: 'white',
                            height: 45
                        }
                    },
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                onClick={handleOpen}
                                sx={{
                                    '&:hover': {
                                        backgroundColor: 'transparent',
                                        boxShadow: 'none'
                                    }
                                }}
                            >
                                <CalendarMonthOutlinedIcon />
                            </IconButton>
                        </InputAdornment>
                    )
                }}
            />

            <Popover open={open} anchorEl={anchorEl} onClose={handleClose} anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
                <Box sx={{ p: 2, width: 320 }}>
                    {/* ปฏิทินเลือกวัน */}
                    <DateCalendar value={tempValue} onChange={handleDateChange} minDate={minDateTime} maxDate={maxDateTime} />

                    {/* dropdown เวลา */}
                    <Grid container spacing={2}>
                        <Grid item xs={6}>
                            <TextField
                                select
                                fullWidth
                                label="ชั่วโมง"
                                value={tempValue.hour().toString().padStart(2, '0')}
                                onChange={(e) => setTempValue(tempValue.hour(parseInt(e.target.value, 10)))}
                            >
                                {hours.map((h) => (
                                    <MenuItem key={h} value={h}>
                                        {h}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                select
                                fullWidth
                                label="นาที"
                                value={tempValue.minute().toString().padStart(2, '0')}
                                onChange={(e) => setTempValue(tempValue.minute(parseInt(e.target.value, 10)))}
                            >
                                {minutes.map((m) => (
                                    <MenuItem key={m} value={m}>
                                        {m}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                    </Grid>

                    {/* ปุ่มยืนยัน */}
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button onClick={handleClose}>ยกเลิก</Button>
                        <Button variant="contained" onClick={handleConfirm}>
                            ตกลง
                        </Button>
                    </Box>
                </Box>
            </Popover>
        </LocalizationProvider>
    );
};

export default EndDateTimePicker;
