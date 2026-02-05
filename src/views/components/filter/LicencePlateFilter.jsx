import React, { useState } from 'react';

import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';

const LicencePlateFilter = (props) => {
    const { handleChange, onSearch } = props;
    const [text, setText] = useState('');

    const handleSearch = () => {
        onSearch(text);
    };

    return (
        <TextField
            fullWidth
            id="licence-plate-filter"
            placeholder="ค้นหาป้ายทะเบียน"
            onChange={(event) => {
                setText(event.target.value);
                handleChange?.(event);
            }}
            sx={{
                '& .MuiOutlinedInput-root': {
                    pr: 0,
                    overflow: 'hidden'
                },
                '& .MuiOutlinedInput-input': { p: '12px' },
                '& .MuiInputAdornment-root': { m: 0, height: '100%' }
            }}
            InputProps={{
                endAdornment: (
                    <InputAdornment position="end">
                        <IconButton
                            edge="end"
                            sx={{
                                borderRadius: '0 6px 6px 0',
                                p: '10px',
                                mr: '-1px',
                                color: '#ffffff',
                                backgroundColor: '#0e215a',
                                '&:hover': { backgroundColor: '#0e215a' },
                                borderTopRightRadius: 'inherit',
                                borderBottomRightRadius: 'inherit'
                            }}
                            onClick={handleSearch}
                        >
                            <SearchIcon />
                        </IconButton>
                    </InputAdornment>
                )
            }}
        />
    );
};

export default LicencePlateFilter;
