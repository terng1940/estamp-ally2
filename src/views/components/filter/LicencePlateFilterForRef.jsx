import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import SearchIcon from '@mui/icons-material/Search';

const LicencePlateFilterForRef = ({
    onSearch,
    onFieldChange,
    placeholder = 'ค้นหา...',
    initialValue = '',
    searchFields = [],
    defaultField = '',
    ...props
}) => {
    const [searchText, setSearchText] = useState(initialValue);
    const [selectedField, setSelectedField] = useState(defaultField || searchFields[0]?.value || '');

    const handleSearch = () => {
        if (onSearch) {
            onSearch(searchText.trim(), selectedField);
        }
    };

    const handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            handleSearch();
        }
    };

    const handleChange = (event) => {
        const value = event.target.value;
        setSearchText(value);

        if (value === '' && onSearch) {
            onSearch('', selectedField);
        }
    };

    const handleFieldChange = (event) => {
        const newField = event.target.value;
        setSelectedField(newField);

        if (onFieldChange) {
            onFieldChange(newField);
        }

        if (searchText.trim() !== '' && onSearch) {
            onSearch(searchText.trim(), newField);
        }
    };

    const handleClear = () => {
        setSearchText('');
        if (onSearch) {
            onSearch('', selectedField);
        }
    };

    return (
        <TextField
            fullWidth
            value={searchText}
            placeholder={placeholder}
            onChange={handleChange}
            onKeyPress={handleKeyPress}
            sx={{
                '& .MuiOutlinedInput-root': {
                    pr: 0,
                    overflow: 'hidden',
                    pl: 1
                },
                '& .MuiOutlinedInput-input': {
                    p: '12px',
                    pl: 1
                },
                '& .MuiInputAdornment-root': { m: 0, height: '100%' }
            }}
            InputProps={{
                startAdornment: searchFields.length > 0 && (
                    <InputAdornment position="start">
                        <Select
                            value={selectedField}
                            onChange={handleFieldChange}
                            variant="standard"
                            disableUnderline
                            sx={{
                                minWidth: 100,
                                '& .MuiSelect-select': {
                                    padding: '8px 16px 8px 8px',
                                    fontSize: '14px'
                                },
                                '& .MuiSvgIcon-root': {
                                    right: 4
                                },
                                backgroundColor: '#f5f5f5',
                                borderRadius: '4px 0 0 4px',
                                ml: -0.5,
                                mr: 1
                            }}
                        >
                            {searchFields.map((field) => (
                                <MenuItem key={field.value} value={field.value}>
                                    {field.label}
                                </MenuItem>
                            ))}
                        </Select>
                    </InputAdornment>
                ),
                endAdornment: (
                    <InputAdornment position="end">
                        {searchText && (
                            <IconButton edge="end" sx={{ padding: '10px 15px' }} onClick={handleClear}>
                                ✕
                            </IconButton>
                        )}
                        <IconButton
                            edge="end"
                            sx={{
                                borderRadius: '0 6px 6px 0',
                                p: '10px',
                                mr: '-1px',
                                color: '#ffffff',
                                backgroundColor: '#0e215a',
                                '&:hover': { backgroundColor: '#0e215a' }
                            }}
                            onClick={handleSearch}
                        >
                            <SearchIcon />
                        </IconButton>
                    </InputAdornment>
                )
            }}
            {...props}
        />
    );
};

export default LicencePlateFilterForRef;
