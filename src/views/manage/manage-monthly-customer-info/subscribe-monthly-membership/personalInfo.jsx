import React from 'react';
import AccordionDetails from '@mui/material/AccordionDetails';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Autocomplete from '@mui/material/Autocomplete';
import china from '../../../../assets/images/icons/china.png';
import japan from '../../../../assets/images/icons/japan.png';
import russia from '../../../../assets/images/icons/russia.png';
import south_korea from '../../../../assets/images/icons/south-korea.png';
import thailand from '../../../../assets/images/icons/thailand.png';
import united_kingdom from '../../../../assets/images/icons/united-kingdom.png';
import united_states from '../../../../assets/images/icons/united-states.png';
import PropTypes from 'prop-types';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';

const countryOptions = [
    { code: '66', name: 'ไทย (+66)', image: thailand },
    { code: '86', name: 'จีน (+86)', image: china },
    { code: '81', name: 'ญี่ปุ่น (+81)', image: japan },
    { code: '82', name: 'เกาหลีใต้ (+82)', image: south_korea },
    { code: '1', name: 'สหรัฐอเมริกา (+1)', image: united_states },
    { code: '44', name: 'สหราชอาณาจักร (+44)', image: united_kingdom },
    { code: '7', name: 'รัสเซีย (+7)', image: russia }
];

const PersonalInfo = ({ formData, errors, onChange, onSearchIdNumber }) => {
    const isMember = formData.customerTypeCode === 'MEMBER';
    return (
        <AccordionDetails>
            <Grid container spacing={1} sx={{ mb: 2, flexDirection: 'column' }}>
                <Box
                    sx={{
                        backgroundColor: '#f5f5f5',
                        borderRadius: '12px',
                        padding: '10px',
                        marginTop: '10px'
                    }}
                >
                    <Grid container spacing={{ xs: 0, md: 2 }}>
                        <Grid item xs={12} sx={{ mb: { xs: 2, md: 0 } }}>
                            <FormControl component="fieldset" sx={{ width: '100%' }}>
                                <RadioGroup
                                    row
                                    name="customerTypeCode"
                                    value={formData.customerTypeCode}
                                    onChange={onChange}
                                    sx={{
                                        backgroundColor: '#f8f9fafa',
                                        borderRadius: '12px',
                                        paddingLeft: '5px',
                                        paddingRight: '5px',
                                        gap: { xs: 0, md: 3 },
                                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
                                        width: '100%'
                                    }}
                                >
                                    <FormControlLabel value="MEMBER" control={<Radio />} label="รายเดือน" />
                                    <FormControlLabel value="JURISTIC" control={<Radio />} label="นิติบุคคล" />
                                </RadioGroup>
                            </FormControl>
                        </Grid>

                        <Grid item xs={12}>
                            <FormControl component="fieldset" sx={{ width: '100%' }}>
                                {' '}
                                {/* ✅ full width */}
                                <RadioGroup
                                    row
                                    name="idType"
                                    value={formData.idType}
                                    onChange={onChange}
                                    sx={{
                                        backgroundColor: '#f8f9fafa',
                                        borderRadius: '12px',
                                        paddingLeft: '5px',
                                        paddingRight: '5px',
                                        gap: { xs: 0, md: 3 },
                                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
                                        width: '100%'
                                    }}
                                >
                                    <FormControlLabel value="thaiId" control={<Radio />} label="บัตรประชาชน" />
                                    <FormControlLabel value="passport" control={<Radio />} label="หนังสือเดินทาง" />
                                </RadioGroup>
                            </FormControl>
                        </Grid>
                    </Grid>
                </Box>

                <Grid
                    item
                    xs={12}
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: { xs: 'flex-start', md: 'center' },
                        p: 0,
                        gap: 1
                    }}
                >
                    <Typography
                        sx={{
                            width: { xs: '100%', md: '33.5%' },
                            mr: { md: 2 },
                            p: 0,
                            fontWeight: 500,
                            display: 'flex',
                            alignItems: 'center'
                        }}
                    >
                        เลขบัตรประชาชน/เลขพาสปอร์ต
                        <span style={{ color: 'red' }}>*</span>
                    </Typography>

                    <TextField
                        fullWidth
                        name="idNumber"
                        value={formData.idNumber}
                        onChange={onChange}
                        error={!!errors.idNumber}
                        helperText={errors.idNumber}
                        placeholder={formData.idType === 'thaiId' ? 'กรอกเลขบัตรประชาชน' : 'กรอกเลขหนังสือเดินทาง'}
                        inputProps={{
                            maxLength: formData.idType === 'thaiId' ? 13 : 20
                        }}
                        sx={{
                            '& .MuiOutlinedInput-input': {
                                padding: '10px'
                            }
                        }}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        edge="end"
                                        onClick={() => onSearchIdNumber(formData.idNumber)}
                                        sx={{
                                            display: isMember ? 'none' : { xs: 'flex', md: 'flex' },
                                            p: '6px',
                                            color: '#ffffff',
                                            backgroundColor: '#0e215a',
                                            '&:hover': { backgroundColor: '#0e215a' },
                                            borderRadius: '100px'
                                        }}
                                    >
                                        <SearchIcon fontSize="small" />
                                    </IconButton>
                                </InputAdornment>
                            )
                        }}
                    />
                </Grid>

                <Grid
                    item
                    xs={12}
                    sx={{
                        display: isMember ? 'none' : { xs: 'flex', md: 'flex' },
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: { xs: 'flex-start', md: 'center' }
                    }}
                >
                    <Typography sx={{ width: { xs: '100%', md: '28%' }, color: isMember ? 'text.disabled' : 'text.primary' }}>
                        จำนวนรถที่สมัครได้ทั้งหมด
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Button
                            type="button"
                            variant="contained"
                            size="small"
                            disabled={isMember}
                            onClick={() => onChange({ target: { name: 'count1', value: Math.max(1, formData.count1 - 1) } })}
                        >
                            −
                        </Button>

                        <Typography
                            sx={{
                                minWidth: 30,
                                textAlign: 'center',
                                color: isMember ? 'text.disabled' : 'text.primary'
                            }}
                        >
                            {formData.count1}
                        </Typography>

                        <Button
                            type="button"
                            variant="contained"
                            size="small"
                            disabled={isMember}
                            onClick={() => onChange({ target: { name: 'count1', value: formData.count1 + 1 } })}
                        >
                            +
                        </Button>
                    </Box>
                </Grid>

                <Grid
                    item
                    xs={12}
                    sx={{
                        display: isMember ? 'none' : { xs: 'flex', md: 'flex' },
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: { xs: 'flex-start', md: 'center' }
                    }}
                >
                    <Typography sx={{ width: { xs: '100%', md: '28%' }, color: isMember ? 'text.disabled' : 'text.primary' }}>
                        จำนวนรถที่เข้าจอดได้ทั้งหมด
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Button
                            type="button"
                            variant="contained"
                            size="small"
                            disabled={isMember}
                            onClick={() => onChange({ target: { name: 'count2', value: Math.max(1, formData.count2 - 1) } })}
                        >
                            −
                        </Button>

                        <Typography
                            sx={{
                                minWidth: 30,
                                textAlign: 'center',
                                color: isMember ? 'text.disabled' : 'text.primary'
                            }}
                        >
                            {formData.count2}
                        </Typography>

                        <Button
                            type="button"
                            variant="contained"
                            size="small"
                            disabled={isMember}
                            onClick={() => onChange({ target: { name: 'count2', value: formData.count2 + 1 } })}
                        >
                            +
                        </Button>
                    </Box>
                </Grid>

                <Grid
                    item
                    xs={12}
                    sx={{
                        display: { xs: 'flex', md: 'flex' },
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: { xs: 'flex-start', md: 'center' }
                    }}
                >
                    <Typography sx={{ width: { xs: '100%', md: '35%' }, mr: 2 }}>
                        ชื่อ (TH)<span style={{ color: 'red' }}>*</span>
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="thaiName"
                        value={formData.thaiName}
                        onChange={onChange}
                        error={!!errors.thaiName}
                        helperText={errors.thaiName}
                        placeholder="กรอกชื่อ"
                    />
                </Grid>

                <Grid
                    item
                    xs={12}
                    sx={{
                        display: { xs: 'flex', md: 'flex' },
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: { xs: 'flex-start', md: 'center' }
                    }}
                >
                    <Typography sx={{ width: { xs: '100%', md: '35%' }, mr: 2 }}>
                        นามสกุล (TH)<span style={{ color: 'red' }}>*</span>
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="thaisurName"
                        value={formData.thaisurName}
                        onChange={onChange}
                        error={!!errors.thaisurName}
                        helperText={errors.thaisurName}
                        placeholder="กรอกนามสกุล"
                    />
                </Grid>

                <Grid
                    item
                    xs={12}
                    sx={{
                        display: { xs: 'flex', md: 'flex' },
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: { xs: 'flex-start', md: 'center' }
                    }}
                >
                    <Typography sx={{ width: { xs: '100%', md: '35%' }, mr: 2 }}>
                        ชื่อ (อังกฤษ){formData.englishName?.trim() && <span style={{ color: 'red' }}> *</span>}
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="englishName"
                        value={formData.englishName}
                        onChange={onChange}
                        error={!!errors.englishName}
                        helperText={errors.englishName}
                        placeholder="กรอกชื่อ ภาษาอังกฤษ"
                    />
                </Grid>

                <Grid
                    item
                    xs={12}
                    sx={{
                        display: { xs: 'flex', md: 'flex' },
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: { xs: 'flex-start', md: 'center' }
                    }}
                >
                    <Typography sx={{ width: { xs: '100%', md: '35%' }, mr: 2 }}>
                        นามสกุล (อังกฤษ){formData.englishsurName?.trim() && <span style={{ color: 'red' }}> *</span>}
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="englishsurName"
                        value={formData.englishsurName}
                        onChange={onChange}
                        error={!!errors.englishsurName}
                        helperText={errors.englishsurName}
                        placeholder="กรอกนามสกุล ภาษาอังกฤษ"
                    />
                </Grid>

                <Grid
                    item
                    xs={12}
                    sx={{
                        display: { xs: 'flex', md: 'flex' },
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: { xs: 'flex-start', md: 'flex-start' },
                        gap: { xs: 1, md: 1 }
                    }}
                >
                    <Typography sx={{ width: { xs: '100%', md: '24.5%' }, mr: 2, mt: 1.5 }}>
                        เบอร์โทร<span style={{ color: 'red' }}>*</span>
                    </Typography>
                    <Autocomplete
                        options={countryOptions}
                        getOptionLabel={(option) => `+${option.code}`}
                        value={countryOptions.find((country) => country.code === formData.countryCode) || countryOptions[0]}
                        onChange={(event, newValue) => {
                            onChange({
                                target: {
                                    name: 'countryCode',
                                    value: newValue ? newValue.code : '66'
                                }
                            });
                        }}
                        sx={{
                            width: { xs: '20%', md: 140 },
                            '& .MuiOutlinedInput-root': {
                                padding: '2.5px'
                            }
                        }}
                        renderOption={(props, option) => (
                            <Box component="li" {...props} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <img src={option.image} alt={option.name} style={{ width: 20, height: 15, objectFit: 'contain' }} />
                                <Typography variant="body2">+{option.code}</Typography>
                            </Box>
                        )}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                error={!!errors.countryCode}
                                placeholder="รหัสประเทศ"
                                sx={{
                                    '& .MuiOutlinedInput-input': { padding: '0px' },
                                    '& .MuiInputLabel-root': { fontSize: '14px' }
                                }}
                            />
                        )}
                    />
                    <Box
                        sx={{
                            flex: 1,
                            maxWidth: { xs: 'calc(100% - 150px)', md: 'calc(100% - 200px)' },
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'flex-start'
                        }}
                    >
                        <TextField
                            type="tel"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={onChange}
                            error={!!errors.phoneNumber}
                            placeholder="กรอกเบอร์โทร"
                            inputProps={{ inputMode: 'numeric' }}
                            sx={{
                                '& .MuiOutlinedInput-root': { height: '40px' }
                            }}
                        />
                        {/* จองพื้นที่ helperText ตายตัว ป้องกันการขยับ */}
                        <Typography
                            variant="caption"
                            sx={{
                                minHeight: '20px', // ✅ สำคัญ: ป้องกัน layout shift
                                color: errors.phoneNumber ? 'error.main' : 'transparent',
                                mt: '4px'
                            }}
                        >
                            {errors.phoneNumber || ' '}
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
        </AccordionDetails>
    );
};

PersonalInfo.propTypes = {
    formData: PropTypes.shape({
        customerTypeCode: PropTypes.string,
        idType: PropTypes.string,
        idNumber: PropTypes.string.isRequired,
        thaiName: PropTypes.string.isRequired,
        thaisurName: PropTypes.string.isRequired,
        englishName: PropTypes.string,
        englishsurName: PropTypes.string,
        phoneNumber: PropTypes.string.isRequired,
        countryCode: PropTypes.string,
        count1: PropTypes.number,
        count2: PropTypes.number
    }).isRequired,
    errors: PropTypes.object.isRequired,
    onChange: PropTypes.func.isRequired,
    onFileChange: PropTypes.func,
    selectedType: PropTypes.string,
    countryCodes: PropTypes.array
};

export default PersonalInfo;
