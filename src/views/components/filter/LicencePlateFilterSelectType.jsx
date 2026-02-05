import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Select from '@mui/material/Select';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';

const LicencePlateFilterSelectType = ({ label, filterOptions, value, selectedField, onChangeValue, onChangeField, onSearch, onClear }) => {
    return (
        <TextField
            fullWidth
            label={label}
            value={value}
            onChange={(e) => onChangeValue(e.target.value)}
            sx={{
                '& .MuiOutlinedInput-root': {
                    pr: 0,
                    overflow: 'hidden',
                    pl: 1
                },
                '& .MuiOutlinedInput-input': {
                    p: '12.5px',
                    pl: 1
                },
                '& .MuiInputAdornment-root': { m: 0, height: '100%' }
            }}
            InputProps={{
                startAdornment: (
                    <InputAdornment position="start">
                        <Select
                            value={selectedField}
                            onChange={(e) => onChangeField(e.target.value)}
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
                            {filterOptions.map((o) => (
                                <MenuItem key={o.value} value={o.value}>
                                    {o.label}
                                </MenuItem>
                            ))}
                        </Select>
                    </InputAdornment>
                ),
                endAdornment: (
                    <InputAdornment
                        position="end"
                        sx={{
                            '& .css-1fraqh-MuiInputBase-root-MuiOutlinedInput-root': { paddingRight: '0px' }
                        }}
                    >
                        {value && (
                            <IconButton size="small" onClick={onClear}>
                                <ClearIcon fontSize="small" />
                            </IconButton>
                        )}
                        <IconButton
                            edge="end"
                            onClick={onSearch}
                            sx={{
                                borderRadius: '0 6px 6px 0',
                                p: '13px',
                                mr: '-1px',
                                color: '#ffffff',
                                backgroundColor: '#0e215a',
                                '&:hover': { backgroundColor: '#0e215a' }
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

export default LicencePlateFilterSelectType;
