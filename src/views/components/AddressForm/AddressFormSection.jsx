import React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import FormControl from '@mui/material/FormControl';
import CardContent from '@mui/material/CardContent';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import CircularProgress from '@mui/material/CircularProgress';
import Autocomplete from '@mui/material/Autocomplete';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';

const AddressFormSection = ({ row, addressData, onUpdateAddress, provinceOptions, loadingProvinces }) => {
    const { addressForm, selectedProvince, selectedDistrict, selectedSubDistrict, zipCode, errors = {} } = addressData;

    const districtOptions = selectedProvince ? selectedProvince.districts : [];
    const subDistrictOptions = selectedDistrict ? selectedDistrict.subDistricts : [];

    const invoiceRuns =
        row.invoice_runnings?.map((items) => {
            const year = items.year?.slice(-2);
            const branch = items.branch_no?.slice(-2);
            const running = items.running_no;
            const type = items.item_master.name_th

            return {
                uuid: items.uuid,
                label: `เลขที่/NO.${year}/${branch}/${running} ${type}`
            };
        }) || [];

    const handleInputChange = (field, value) => {
        onUpdateAddress(row.uuid, {
            addressForm: {
                ...addressForm,
                [field]: value
            },
            errors: {
                ...errors,
                [field]: ''
            }
        });
    };

    const handleProvinceChange = (_, newValue) => {
        onUpdateAddress(row.uuid, {
            selectedProvince: newValue,
            selectedDistrict: null,
            selectedSubDistrict: null,
            zipCode: '',
            addressForm: {
                ...addressForm,
                province: newValue?.label || '',
                district: '',
                sub_district: '',
                zip_code: ''
            },
            errors: {
                ...errors,
                province: '',
                district: '',
                subDistrict: '',
                zipCode: ''
            }
        });
    };

    const handleDistrictChange = (_, newValue) => {
        onUpdateAddress(row.uuid, {
            selectedDistrict: newValue,
            selectedSubDistrict: null,
            zipCode: '',
            addressForm: {
                ...addressForm,
                district: newValue?.label || '',
                sub_district: '',
                zip_code: ''
            },
            errors: {
                ...errors,
                district: '',
                subDistrict: '',
                zipCode: ''
            }
        });
    };

    const handleSubDistrictChange = (_, newValue) => {
        const newZipCode = newValue?.zipCodes?.length > 0 ? newValue.zipCodes[0] : '';
        onUpdateAddress(row.uuid, {
            selectedSubDistrict: newValue,
            zipCode: newZipCode,
            addressForm: {
                ...addressForm,
                sub_district: newValue?.label || '',
                zip_code: newZipCode
            },
            errors: {
                ...errors,
                subDistrict: '',
                zipCode: ''
            }
        });
    };

    return (
        <Card sx={{ flex: 1, borderRadius: '10px' }}>
            <Grid container spacing={1}>
                <Grid item xs={12} md={12}>
                    <Box
                        sx={{
                            display: 'flex',
                            gap: 1,
                            pl: 0.3
                        }}
                    >
                        <FormControl component="fieldset" sx={{ width: '100%' }}>
                            <RadioGroup
                                row
                                name={`invoiceRunning-${row.uuid}`}
                                value={addressData.addressForm.invoiceRunning || ''}
                                onChange={(e) => handleInputChange('invoiceRunning', e.target.value)}
                                sx={{
                                    display: 'flex ',
                                    flexDirection: 'row ',
                                    gap: 1 
                                }}
                            >
                                {invoiceRuns.map((item) => (
                                    <Box
                                        key={item.uuid}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            background: '#f6f7fa',
                                            color: '#333',
                                            padding: '0px 14px',
                                            borderRadius: '10px',
                                            border: '1px solid #e0e4eb'
                                        }}
                                    >
                                        <FormControlLabel
                                            value={item.uuid}
                                            control={<Radio />}
                                            label={item.label}
                                            sx={{
                                                margin: 0
                                            }}
                                        />
                                    </Box>
                                ))}
                            </RadioGroup>
                        </FormControl>
                    </Box>
                </Grid>
            </Grid>
            <CardHeader
                title="กรอกที่อยู่"
                titleTypographyProps={{ fontWeight: 'bold', color: 'grey' }}
                sx={{ '& .MuiCardHeader-title': { fontSize: '14px' }, pb: 0 }}
            />
            <CardContent sx={{ pt: 1 }}>
                <Grid item xs={12} sx={{ mb: 2 }}>
                    <FormControl component="fieldset" sx={{ width: '100%' }}>
                        <RadioGroup
                            row
                            name="customerTypeCode"
                            value={addressForm.customerTypeCode}
                            onChange={(e) => handleInputChange('customerTypeCode', e.target.value)}
                            sx={{ padding: '0 5px', gap: { xs: 0, md: 3 }, width: '100%' }}
                        >
                            <FormControlLabel value="INDIVIDUAL" control={<Radio />} label="บุคคล" />
                            <FormControlLabel value="JURISTIC" control={<Radio />} label="นิติบุคคล" />
                        </RadioGroup>
                    </FormControl>
                </Grid>

                <Grid container spacing={1} sx={{ mb: 1 }}>
                    <Grid item xs={12} md={3}>
                        <Typography variant="subtitle1" gutterBottom>
                            ชื่อ (TH)
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="กรอกชื่อ"
                            value={addressForm.nameTH?.trim() ? addressForm.nameTH : row?.order?.customer?.first_name || ''}
                            onChange={(e) => handleInputChange('nameTH', e.target.value)}
                            sx={{
                                '& .MuiOutlinedInput-input': { padding: '10px' },
                                '& .MuiOutlinedInput-root': {
                                    '&.Mui-error fieldset': {
                                        borderColor: 'red',
                                        borderWidth: '2px'
                                    }
                                }
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Typography variant="subtitle1" gutterBottom>
                            นามสกุล (TH)
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="กรอกนามสกุล"
                            value={addressForm.surnameTH?.trim() ? addressForm.surnameTH : row?.order?.customer?.last_name || ''}
                            onChange={(e) => handleInputChange('surnameTH', e.target.value)}
                            sx={{
                                '& .MuiOutlinedInput-input': { padding: '10px' },
                                '& .MuiOutlinedInput-root': {
                                    '&.Mui-error fieldset': {
                                        borderColor: 'red',
                                        borderWidth: '2px'
                                    }
                                }
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Typography variant="subtitle1" gutterBottom>
                            เลขบัตร/เลขใบกำกับภาษี
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="กรอกเลขใบกำกับภาษี"
                            value={addressForm.taxId?.trim() ? addressForm.taxId : row?.order?.customer?.card_id || ''}
                            onChange={(e) => handleInputChange('taxId', e.target.value)}
                            inputProps={{
                                maxLength: 13
                            }}
                            sx={{
                                '& .MuiOutlinedInput-input': { padding: '10px' },
                                '& .MuiOutlinedInput-root': {
                                    '&.Mui-error fieldset': {
                                        borderColor: 'red',
                                        borderWidth: '2px'
                                    }
                                }
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Typography variant="subtitle1" gutterBottom>
                            อีเมล์
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="กรอกอีเมล์"
                            value={addressForm.email?.trim() ? addressForm.email : row?.order?.customer?.email || ''}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            sx={{
                                '& .MuiOutlinedInput-input': { padding: '10px' },
                                '& .MuiOutlinedInput-root': {
                                    '&.Mui-error fieldset': {
                                        borderColor: 'red',
                                        borderWidth: '2px'
                                    }
                                }
                            }}
                        />
                    </Grid>
                </Grid>

                <Grid container spacing={1} sx={{ mb: 1 }}>
                    <Grid item xs={12} md={3}>
                        <Typography variant="subtitle1" gutterBottom>
                            เลขที่<span style={{ color: 'red' }}>*</span>
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="กรอกเลขที่บ้านหรืออาคาร"
                            value={addressForm.address_no}
                            onChange={(e) => handleInputChange('address_no', e.target.value)}
                            error={!!errors.address_no}
                            helperText={errors.address_no}
                            sx={{
                                '& .MuiOutlinedInput-input': { padding: '10px' },
                                '& .MuiOutlinedInput-root': {
                                    '&.Mui-error fieldset': {
                                        borderColor: 'red',
                                        borderWidth: '2px'
                                    }
                                }
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Typography variant="subtitle1" gutterBottom>
                            อาคาร/หมู่บ้าน
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="กรอกชื่ออาคาร/หมู่บ้าน"
                            value={addressForm.village}
                            onChange={(e) => handleInputChange('village', e.target.value)}
                            sx={{
                                '& .MuiOutlinedInput-input': { padding: '10px' },
                                '& .MuiOutlinedInput-root': {
                                    '&.Mui-error fieldset': {
                                        borderColor: 'red',
                                        borderWidth: '2px'
                                    }
                                }
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} md={2}>
                        <Typography variant="subtitle1" gutterBottom>
                            หมู่ที่
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="กรอกหมู่ที่"
                            value={addressForm.villageNo}
                            onChange={(e) => handleInputChange('villageNo', e.target.value)}
                            sx={{
                                '& .MuiOutlinedInput-input': { padding: '10px' },
                                '& .MuiOutlinedInput-root': {
                                    '&.Mui-error fieldset': {
                                        borderColor: 'red',
                                        borderWidth: '2px'
                                    }
                                }
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} md={2}>
                        <Typography variant="subtitle1" gutterBottom>
                            ตรอก/ซอย
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="กรอกชื่อตรอก/ซอย"
                            value={addressForm.alley}
                            onChange={(e) => handleInputChange('alley', e.target.value)}
                            sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        />
                    </Grid>
                    <Grid item xs={12} md={2}>
                        <Typography variant="subtitle1" gutterBottom>
                            ถนน
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="กรอกชื่อถนน"
                            value={addressForm.street}
                            onChange={(e) => handleInputChange('street', e.target.value)}
                            sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        />
                    </Grid>
                </Grid>

                <Grid container spacing={1} sx={{ mb: 1 }}>
                    <Grid item xs={12} md={3}>
                        <Typography variant="subtitle1" gutterBottom>
                            จังหวัด<span style={{ color: 'red' }}>*</span>
                        </Typography>
                        <Autocomplete
                            options={provinceOptions}
                            value={selectedProvince}
                            onChange={handleProvinceChange}
                            loading={loadingProvinces}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    placeholder="ค้นหาจังหวัด..."
                                    error={!!errors.province}
                                    helperText={errors.province}
                                    InputProps={{
                                        ...params.InputProps,
                                        endAdornment: (
                                            <>
                                                {loadingProvinces && <CircularProgress size={16} />}
                                                {params.InputProps.endAdornment}
                                            </>
                                        )
                                    }}
                                />
                            )}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    padding: '3px',
                                    '&.Mui-error fieldset': {
                                        borderColor: 'red',
                                        borderWidth: '2px'
                                    }
                                }
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Typography variant="subtitle1" gutterBottom>
                            อำเภอ/เขต<span style={{ color: 'red' }}>*</span>
                        </Typography>
                        <Autocomplete
                            options={districtOptions}
                            value={selectedDistrict}
                            onChange={handleDistrictChange}
                            disabled={!selectedProvince}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    placeholder="ค้นหาอำเภอ/เขต..."
                                    error={!!errors.district}
                                    helperText={errors.district}
                                />
                            )}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    padding: '3px',
                                    '&.Mui-error fieldset': {
                                        borderColor: 'red',
                                        borderWidth: '2px'
                                    }
                                }
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Typography variant="subtitle1" gutterBottom>
                            แขวง/ตำบล<span style={{ color: 'red' }}>*</span>
                        </Typography>
                        <Autocomplete
                            options={subDistrictOptions}
                            value={selectedSubDistrict}
                            onChange={handleSubDistrictChange}
                            disabled={!selectedDistrict}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    placeholder="ค้นหาแขวง/ตำบล..."
                                    error={!!errors.subDistrict}
                                    helperText={errors.subDistrict}
                                />
                            )}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    padding: '3px',
                                    '&.Mui-error fieldset': {
                                        borderColor: 'red',
                                        borderWidth: '2px'
                                    }
                                }
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Typography variant="subtitle1" gutterBottom>
                            รหัสไปรษณีย์<span style={{ color: 'red' }}>*</span>
                        </Typography>
                        <TextField
                            fullWidth
                            value={zipCode}
                            InputProps={{ readOnly: true }}
                            error={!!errors.zipCode}
                            helperText={errors.zipCode}
                            sx={{
                                '& .MuiOutlinedInput-input': {
                                    padding: '10px',
                                    backgroundColor: '#f5f5f5'
                                },
                                '& .MuiOutlinedInput-root': {
                                    '&.Mui-error fieldset': {
                                        borderColor: 'red',
                                        borderWidth: '2px'
                                    }
                                }
                            }}
                        />
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    );
};

export { AddressFormSection };
