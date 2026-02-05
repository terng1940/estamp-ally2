/* eslint-disable react/prop-types */
import React, { useEffect, useState } from 'react';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';

const LicencePlateFilterForReport = ({
    value, // optional -> controlled
    handleChange, // (event) => void
    onSearch = () => {}, // optional -> default noop
    placeholder = 'ค้นหาป้ายทะเบียน'
}) => {
    const [text, setText] = useState(value ?? '');

    useEffect(() => {
        if (value !== undefined && value !== text) {
            setText(value);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value]);

    const triggerSearch = () => {
        if (typeof onSearch === 'function') onSearch(text.trim());
    };

    return (
        <TextField
            fullWidth
            id="licence-plate-filter"
            placeholder={placeholder}
            value={text}
            onChange={(event) => {
                const v = event.target.value;
                setText(v);
                handleChange?.(event);
            }}
            onKeyDown={(e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    triggerSearch();
                }
            }}
            // ปรับ spacing ขวาให้ไอคอนชิดขอบ
            sx={{
                // คลิปตามมุมโค้ง + ตัด padding ขวา
                '& .MuiOutlinedInput-root': {
                    pr: 0,
                    overflow: 'hidden'
                    // ถ้าอยากกำหนดรัศมีเอง: borderRadius: 1.5
                },
                '& .MuiOutlinedInput-input': { p: '12px' },
                '& .MuiInputAdornment-root': { m: 0, height: '100%' }
            }}
            InputProps={{
                endAdornment: (
                    <InputAdornment position="end" sx={{ mr: 0 }}>
                        <IconButton
                            type="button"
                            edge="end"
                            onClick={triggerSearch}
                            sx={{
                                borderRadius: '0 6px 6px 0',
                                p: '10px',
                                // ดึงให้ชิดขอบขวาสุด (หักเส้นขอบ 1px / spacing ของ input)
                                mr: '-1px',
                                color: '#ffffff',
                                backgroundColor: '#0e215a',
                                '&:hover': { backgroundColor: '#0e215a' },
                                borderTopRightRadius: 'inherit', // รับมุมโค้งจาก input
                                borderBottomRightRadius: 'inherit' // รับมุมโค้งจาก input
                            }}
                        >
                            <SearchIcon />
                        </IconButton>
                    </InputAdornment>
                )
            }}
        />
    );
};

export default LicencePlateFilterForReport;
