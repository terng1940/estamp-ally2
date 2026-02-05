import React from 'react';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import FormHelperText from '@mui/material/FormHelperText';
import Autocomplete from '@mui/material/Autocomplete';
import PropTypes from 'prop-types';

const AddressInfo = ({ formData, errors, onChange, provinceOptions = [] }) => {
    const selectedProvince = provinceOptions?.find((p) => p.value === formData.province) || null;
    const districtOptions = selectedProvince?.districts || [];

    const selectedDistrict = districtOptions?.find((d) => d.value === formData.district) || null;
    const subDistrictOptions = selectedDistrict?.subDistricts || [];

    const selectedWorkProvince = provinceOptions?.find((p) => p.value === formData.workProvince) || null;
    const workDistrictOptions = selectedWorkProvince?.districts || [];

    const selectedWorkDistrict = workDistrictOptions?.find((d) => d.value === formData.workDistrict) || null;
    const workSubDistrictOptions = selectedWorkDistrict?.subDistricts || [];

    const workFields = [
        formData.taxId,
        formData.companyName,
        formData.workHouseNo,
        formData.workBuilding,
        formData.workAlley,
        formData.workRoad,
        formData.workProvince,
        formData.workDistrict,
        formData.workSubDistrict,
        formData.workPostalCode
    ];

    const isWorkAddressRequired = workFields.some((v) => v?.trim?.() !== '');

    return (
        <AccordionDetails>
            <Grid container spacing={1} sx={{ mb: 1 }}>
                <Grid item xs={12} md={3}>
                    <Typography variant="subtitle1" gutterBottom>
                        เลขที่<span style={{ color: 'red' }}>*</span>
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="addressNo"
                        value={formData.addressNo}
                        onChange={onChange}
                        error={!!errors.addressNo}
                        helperText={errors.addressNo}
                        placeholder="กรอกเลขที่บ้านหรืออาคาร"
                    />
                </Grid>
                <Grid item xs={12} md={3}>
                    <Typography variant="subtitle1" gutterBottom>
                        อาคาร/หมู่บ้าน
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="village"
                        value={formData.village}
                        onChange={onChange}
                        placeholder="กรอกชื่ออาคาร/หมู่บ้าน"
                    />
                </Grid>
                <Grid item xs={12} md={2}>
                    <Typography variant="subtitle1" gutterBottom>
                        หมู่ที่
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="villageNo"
                        value={formData.villageNo}
                        onChange={onChange}
                        placeholder="หมู่ที่"
                    />
                </Grid>
                <Grid item xs={12} md={2}>
                    <Typography variant="subtitle1" gutterBottom>
                        ตรอก/ซอย
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="alley"
                        value={formData.alley}
                        onChange={onChange}
                        placeholder="กรอกชื่อตรอก/ซอย"
                    />
                </Grid>
                <Grid item xs={12} md={2}>
                    <Typography variant="subtitle1" gutterBottom>
                        ถนน
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="road"
                        value={formData.road}
                        onChange={onChange}
                        placeholder="กรอกชื่อถนน"
                    />
                </Grid>
            </Grid>

            <Grid container spacing={1} sx={{ mb: 1 }}>
                <Grid item xs={12} md={3}>
                    <Typography variant="subtitle1" gutterBottom>
                        จังหวัด<span style={{ color: 'red' }}>*</span>
                    </Typography>
                    <FormControl fullWidth error={!!errors.province}>
                        <Autocomplete
                            options={provinceOptions || []}
                            getOptionLabel={(option) => option.label || ''}
                            value={provinceOptions?.find((p) => p.value === formData.province) || null}
                            onChange={(event, newValue) => {
                                const syntheticEvent = {
                                    target: {
                                        name: 'province',
                                        value: newValue ? newValue.value : ''
                                    }
                                };
                                onChange(syntheticEvent);
                            }}
                            renderInput={(params) => <TextField {...params} error={!!errors.province} placeholder="ค้นหาจังหวัด..." />}
                            noOptionsText="ไม่พบจังหวัด"
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    padding: '3px'
                                }
                            }}
                        />
                        {errors.province && <FormHelperText>{errors.province}</FormHelperText>}
                    </FormControl>
                </Grid>

                <Grid item xs={12} md={3}>
                    <Typography variant="subtitle1" gutterBottom>
                        อำเภอ/เขต<span style={{ color: 'red' }}>*</span>
                    </Typography>
                    <FormControl fullWidth error={!!errors.district}>
                        <Autocomplete
                            options={districtOptions || []}
                            getOptionLabel={(option) => option.label || ''}
                            value={districtOptions?.find((d) => d.value === formData.district) || null}
                            onChange={(event, newValue) => {
                                const syntheticEvent = {
                                    target: {
                                        name: 'district',
                                        value: newValue ? newValue.value : ''
                                    }
                                };
                                onChange(syntheticEvent);
                            }}
                            renderInput={(params) => <TextField {...params} error={!!errors.district} placeholder="ค้นหาอำเภอ/เขต..." />}
                            noOptionsText="ไม่พบอำเภอ/เขต"
                            disabled={!formData.province}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    padding: '3px'
                                }
                            }}
                        />
                        {errors.district && <FormHelperText>{errors.district}</FormHelperText>}
                    </FormControl>
                </Grid>

                <Grid item xs={12} md={3}>
                    <Typography variant="subtitle1" gutterBottom>
                        แขวง/ตำบล<span style={{ color: 'red' }}>*</span>
                    </Typography>
                    <FormControl fullWidth error={!!errors.subDistrict}>
                        <Autocomplete
                            options={subDistrictOptions || []}
                            getOptionLabel={(option) => option.label || ''}
                            value={subDistrictOptions?.find((s) => s.value === formData.subDistrict) || null}
                            onChange={(event, newValue) => {
                                const syntheticEvent = {
                                    target: {
                                        name: 'subDistrict',
                                        value: newValue ? newValue.value : ''
                                    }
                                };
                                onChange(syntheticEvent);
                            }}
                            renderInput={(params) => <TextField {...params} error={!!errors.subDistrict} placeholder="ค้นหาแขวง/ตำบล..." />}
                            noOptionsText="ไม่พบแขวง/ตำบล"
                            disabled={!formData.district}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    padding: '3px'
                                }
                            }}
                        />
                        {errors.subDistrict && <FormHelperText>{errors.subDistrict}</FormHelperText>}
                    </FormControl>
                </Grid>

                <Grid item xs={12} md={3}>
                    <Typography variant="subtitle1" gutterBottom>
                        รหัสไปรษณีย์<span style={{ color: 'red' }}>*</span>
                    </Typography>
                    <Autocomplete
                        options={formData.availableZipCodes || []}
                        getOptionLabel={(option) => option.zip_code || ''}
                        value={(formData.availableZipCodes || []).find((z) => z.zip_code === formData.postalCode) || null}
                        onChange={(event, newValue) => {
                            const syntheticEvent = {
                                target: {
                                    name: 'postalCode',
                                    value: newValue ? newValue.zip_code : ''
                                }
                            };
                            onChange(syntheticEvent);
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                placeholder="เลือกหรือค้นหารหัสไปรษณีย์..."
                                error={!!errors.postalCode}
                                helperText={errors.postalCode}
                            />
                        )}
                        disabled={!formData.subDistrict}
                        noOptionsText="ไม่พบรหัสไปรษณีย์"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                padding: '3px'
                            }
                        }}
                    />
                </Grid>
            </Grid>

            <Divider sx={{ my: 4.5 }} />

            <Typography variant="h4" component="h2" gutterBottom>
                ที่อยู่ที่ทำงาน
            </Typography>

            <Grid container spacing={1} sx={{ mb: 1 }}>
                <Grid item xs={12} md={6}>
                    <Typography variant="subtitle1" gutterBottom>
                        เลขที่ผู้เสียภาษี{isWorkAddressRequired && <span style={{ color: 'red' }}> *</span>}
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="taxId"
                        value={formData.taxId}
                        onChange={onChange}
                        error={!!errors.taxId}
                        helperText={errors.taxId}
                        placeholder="กรอกเลขที่ผู้เสียภาษี"
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <Typography variant="subtitle1" gutterBottom>
                        ชื่อบริษัท{isWorkAddressRequired && <span style={{ color: 'red' }}> *</span>}
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="companyName"
                        value={formData.companyName}
                        onChange={onChange}
                        error={!!errors.companyName}
                        helperText={errors.companyName}
                        placeholder="กรุณากรอกชื่อบริษัท"
                    />
                </Grid>
            </Grid>

            <Grid container spacing={1} sx={{ mb: 1 }}>
                <Grid item xs={12} md={3}>
                    <Typography variant="subtitle1" gutterBottom>
                        เลขที่{isWorkAddressRequired && <span style={{ color: 'red' }}> *</span>}
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="workHouseNo"
                        value={formData.workHouseNo}
                        onChange={onChange}
                        error={!!errors.workHouseNo}
                        helperText={errors.workHouseNo}
                        placeholder="กรอกเลขที่บ้านหรืออาคาร"
                    />
                </Grid>
                <Grid item xs={12} md={3}>
                    <Typography variant="subtitle1" gutterBottom>
                        อาคาร/หมู่บ้าน
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="workBuilding"
                        value={formData.workBuilding}
                        onChange={onChange}
                        placeholder="กรอกชื่ออาคาร/หมู่บ้าน"
                    />
                </Grid>
                <Grid item xs={12} md={3}>
                    <Typography variant="subtitle1" gutterBottom>
                        ตรอก/ซอย
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="workAlley"
                        value={formData.workAlley}
                        onChange={onChange}
                        placeholder="กรอกชื่อตรอก/ซอย"
                    />
                </Grid>
                <Grid item xs={12} md={3}>
                    <Typography variant="subtitle1" gutterBottom>
                        ถนน
                    </Typography>
                    <TextField
                        sx={{ '& .MuiOutlinedInput-input': { padding: '10px' } }}
                        fullWidth
                        name="workRoad"
                        value={formData.workRoad}
                        onChange={onChange}
                        placeholder="กรอกชื่อถนน"
                    />
                </Grid>
            </Grid>

            <Grid container spacing={1} sx={{ mb: 1 }}>
                <Grid item xs={12} md={3}>
                    <Typography variant="subtitle1" gutterBottom>
                        จังหวัด{isWorkAddressRequired && <span style={{ color: 'red' }}> *</span>}
                    </Typography>
                    <FormControl fullWidth error={!!errors.workProvince}>
                        <Autocomplete
                            options={provinceOptions || []}
                            getOptionLabel={(option) => option.label || ''}
                            value={provinceOptions?.find((p) => p.value === formData.workProvince) || null}
                            onChange={(event, newValue) => {
                                const syntheticEvent = {
                                    target: {
                                        name: 'workProvince',
                                        value: newValue ? newValue.value : ''
                                    }
                                };
                                onChange(syntheticEvent);
                            }}
                            renderInput={(params) => <TextField {...params} error={!!errors.workProvince} placeholder="ค้นหาจังหวัด..." />}
                            noOptionsText="ไม่พบจังหวัด"
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    padding: '3px'
                                }
                            }}
                        />
                        {errors.workProvince && <FormHelperText>{errors.workProvince}</FormHelperText>}
                    </FormControl>
                </Grid>

                <Grid item xs={12} md={3}>
                    <Typography variant="subtitle1" gutterBottom>
                        อำเภอ/เขต{isWorkAddressRequired && <span style={{ color: 'red' }}> *</span>}
                    </Typography>
                    <FormControl fullWidth error={!!errors.workDistrict}>
                        <Autocomplete
                            options={workDistrictOptions || []}
                            getOptionLabel={(option) => option.label || ''}
                            value={workDistrictOptions?.find((d) => d.value === formData.workDistrict) || null}
                            onChange={(event, newValue) => {
                                const syntheticEvent = {
                                    target: {
                                        name: 'workDistrict',
                                        value: newValue ? newValue.value : ''
                                    }
                                };
                                onChange(syntheticEvent);
                            }}
                            renderInput={(params) => (
                                <TextField {...params} error={!!errors.workDistrict} placeholder="ค้นหาอำเภอ/เขต..." />
                            )}
                            noOptionsText="ไม่พบอำเภอ/เขต"
                            disabled={!formData.workProvince}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    padding: '3px'
                                }
                            }}
                        />
                        {errors.workDistrict && <FormHelperText>{errors.workDistrict}</FormHelperText>}
                    </FormControl>
                </Grid>

                <Grid item xs={12} md={3}>
                    <Typography variant="subtitle1" gutterBottom>
                        แขวง/ตำบล{isWorkAddressRequired && <span style={{ color: 'red' }}> *</span>}
                    </Typography>
                    <FormControl fullWidth error={!!errors.workSubDistrict}>
                        <Autocomplete
                            options={workSubDistrictOptions || []}
                            getOptionLabel={(option) => option.label || ''}
                            value={workSubDistrictOptions?.find((s) => s.value === formData.workSubDistrict) || null}
                            onChange={(event, newValue) => {
                                const syntheticEvent = {
                                    target: {
                                        name: 'workSubDistrict',
                                        value: newValue ? newValue.value : ''
                                    }
                                };
                                onChange(syntheticEvent);
                            }}
                            renderInput={(params) => (
                                <TextField {...params} error={!!errors.workSubDistrict} placeholder="ค้นหาแขวง/ตำบล..." />
                            )}
                            noOptionsText="ไม่พบแขวง/ตำบล"
                            disabled={!formData.workDistrict}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    padding: '3px'
                                }
                            }}
                        />
                        {errors.workSubDistrict && <FormHelperText>{errors.workSubDistrict}</FormHelperText>}
                    </FormControl>
                </Grid>

                <Grid item xs={12} md={3}>
                    <Typography variant="subtitle1" gutterBottom>
                        รหัสไปรษณีย์{isWorkAddressRequired && <span style={{ color: 'red' }}> *</span>}
                    </Typography>
                    <Autocomplete
                        options={formData.workAvailableZipCodes || []}
                        getOptionLabel={(option) => option.zip_code || ''}
                        value={(formData.workAvailableZipCodes || []).find((z) => z.zip_code === formData.workPostalCode) || null}
                        onChange={(event, newValue) => {
                            const syntheticEvent = {
                                target: {
                                    name: 'workPostalCode',
                                    value: newValue ? newValue.zip_code : ''
                                }
                            };
                            onChange(syntheticEvent);
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                placeholder="เลือกหรือค้นหารหัสไปรษณีย์..."
                                error={!!errors.workPostalCode}
                                helperText={errors.workPostalCode}
                            />
                        )}
                        disabled={!formData.workSubDistrict}
                        noOptionsText="ไม่พบรหัสไปรษณีย์"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                padding: '3px'
                            }
                        }}
                    />
                </Grid>
            </Grid>
        </AccordionDetails>
    );
};

AddressInfo.propTypes = {
    formData: PropTypes.shape({
        // ที่อยู่หลัก (Required เสมอ)
        addressNo: PropTypes.string.isRequired,
        province: PropTypes.string.isRequired,
        district: PropTypes.string.isRequired,
        subDistrict: PropTypes.string.isRequired,
        postalCode: PropTypes.string.isRequired,

        // ที่อยู่หลัก (ไม่บังคับ)
        village: PropTypes.string,
        villageNo: PropTypes.string,
        alley: PropTypes.string,
        road: PropTypes.string,

        // ที่อยู่ที่ทำงาน (ไม่บังคับ)
        taxId: PropTypes.string,
        companyName: PropTypes.string,
        workHouseNo: PropTypes.string,
        workBuilding: PropTypes.string,
        workAlley: PropTypes.string,
        workRoad: PropTypes.string,
        workProvince: PropTypes.string,
        workDistrict: PropTypes.string,
        workSubDistrict: PropTypes.string,
        workPostalCode: PropTypes.string
    }).isRequired,
    errors: PropTypes.shape({
        addressNo: PropTypes.string,
        province: PropTypes.string,
        district: PropTypes.string,
        subDistrict: PropTypes.string,
        postalCode: PropTypes.string,
        taxId: PropTypes.string,
        companyName: PropTypes.string,
        workHouseNo: PropTypes.string,
        workProvince: PropTypes.string,
        workDistrict: PropTypes.string,
        workSubDistrict: PropTypes.string,
        workPostalCode: PropTypes.string
    }).isRequired,
    onChange: PropTypes.func.isRequired,
    provinceOptions: PropTypes.arrayOf(
        PropTypes.shape({
            value: PropTypes.string,
            label: PropTypes.string,
            districts: PropTypes.arrayOf(
                PropTypes.shape({
                    value: PropTypes.string,
                    label: PropTypes.string,
                    subDistricts: PropTypes.arrayOf(
                        PropTypes.shape({
                            value: PropTypes.string,
                            label: PropTypes.string,
                            zipCodes: PropTypes.arrayOf(
                                PropTypes.shape({
                                    uuid: PropTypes.string,
                                    zip_code: PropTypes.string
                                })
                            )
                        })
                    )
                })
            )
        })
    )
};
export default AddressInfo;
