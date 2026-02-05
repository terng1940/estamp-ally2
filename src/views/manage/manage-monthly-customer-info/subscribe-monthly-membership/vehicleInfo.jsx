import React from 'react';
import Card from '@mui/material/Card';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import PropTypes from 'prop-types';

const VehicleInfo = ({
    formData,
    errors,
    onChange,
    onFileChange,
    onAddVehicle,
    onRemoveVehicle,
    provinceOptions = [],
    brandOptions = [],
    documentRequirements,
    selectedType
}) => {
    if (!documentRequirements || !documentRequirements[selectedType]) {
        return (
            <AccordionDetails>
                <Typography>กำลังโหลดข้อมูล...</Typography>
            </AccordionDetails>
        );
    }
    return (
        <AccordionDetails>
            {formData.vehicles.map((vehicle, index) => (
                <Box key={index} sx={{ mb: 3, mt: 3 }}>
                    <Typography variant="h5" gutterBottom>
                        ข้อมูลป้ายทะเบียนคันที่ {index + 1} <span style={{ color: 'red' }}>*</span>
                    </Typography>

                    <Grid container spacing={1} sx={{ mb: 1 }}>
                        {/* License Plate */}
                        <Grid item xs={12} md={3}>
                            <TextField
                                fullWidth
                                name={`vehicles[${index}].licensePlate`}
                                value={vehicle.licensePlate}
                                onChange={onChange}
                                error={!!errors?.vehicles?.[index]?.licensePlate}
                                helperText={errors?.vehicles?.[index]?.licensePlate}
                                placeholder="กรุณากรอกทะเบียน"
                                sx={{
                                    '& .MuiOutlinedInput-input': {
                                        padding: '10.5px'
                                    }
                                }}
                            />
                        </Grid>

                        {/* Province */}
                        <Grid item xs={12} md={3}>
                            <Autocomplete
                                options={provinceOptions || []}
                                getOptionLabel={(option) => option.label || ''}
                                value={provinceOptions?.find((p) => p.value === vehicle.province) || null}
                                onChange={(event, newValue) => {
                                    onChange({
                                        target: { name: `vehicles[${index}].province`, value: newValue ? newValue.value : '' }
                                    });
                                }}
                                renderInput={(params) => (
                                    <TextField {...params} error={!!errors?.vehicles?.[index]?.province} placeholder="ค้นหาจังหวัด..." />
                                )}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        padding: '3px'
                                    }
                                }}
                            />
                        </Grid>

                        {/* Vehicle Brand */}
                        <Grid item xs={12} md={3}>
                            <Autocomplete
                                options={brandOptions || []}
                                getOptionLabel={(option) => option.label || ''}
                                value={brandOptions?.find((b) => b.value === vehicle.vehicleType) || null}
                                onChange={(event, newValue) => {
                                    onChange({
                                        target: {
                                            name: `vehicles[${index}].vehicleType`,
                                            value: newValue ? newValue.uuid : ''
                                        }
                                    });
                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        error={!!errors?.vehicles?.[index]?.vehicleType}
                                        placeholder="ค้นหายี่ห้อรถ..."
                                    />
                                )}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        padding: '3px'
                                    }
                                }}
                            />
                        </Grid>

                        {/* Vehicle Color */}
                        <Grid item xs={12} md={3}>
                            <TextField
                                fullWidth
                                name={`vehicles[${index}].vehicleColor`}
                                value={vehicle.vehicleColor}
                                onChange={onChange}
                                error={!!errors?.vehicles?.[index]?.vehicleColor}
                                helperText={errors?.vehicles?.[index]?.vehicleColor}
                                placeholder="กรุณากรอกสีของรถ"
                                sx={{
                                    '& .MuiOutlinedInput-input': {
                                        padding: '10.5px'
                                    }
                                }}
                            />
                        </Grid>
                    </Grid>

                    {/* Loop เอกสาร */}
                    {documentRequirements[selectedType]?.map((doc, docIndex) => (
                        <Card key={docIndex} sx={{ p: 0, borderRadius: 0, m: 0 }}>
                            <CardContent
                                sx={{
                                    p: 1,
                                    '&.MuiCardContent-root': {
                                        padding: '8px'
                                    }
                                }}
                            >
                                <Grid container spacing={1} alignItems="center" sx={{}}>
                                    <Grid item xs={12} md={3}>
                                        <Typography variant="subtitle1" fontWeight="bold" sx={{ color: 'gray' }}>
                                            {doc.label} <span style={{ color: doc.required ? 'red' : 'grey' }}>*</span>
                                        </Typography>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        {vehicle.files?.[doc.key] && (
                                            <Typography variant="body2">ชื่อไฟล์: {vehicle.files[doc.key].name}</Typography>
                                        )}
                                        {errors?.vehicles?.[index]?.files?.[doc.key] && (
                                            <Typography variant="body2" color="error">
                                                {errors.vehicles[index].files[doc.key]}
                                            </Typography>
                                        )}
                                    </Grid>
                                    <Grid item xs={12} md={3}>
                                        <input
                                            type="file"
                                            accept=".pdf,.png,.jpg,.jpeg"
                                            style={{ display: 'none' }}
                                            id={`upload-${doc.key}-${index}`}
                                            onChange={(e) => onFileChange(e, `vehicles[${index}].files.${doc.key}`)}
                                        />
                                        <label htmlFor={`upload-${doc.key}-${index}`}>
                                            <Button variant="contained" color="primary" component="span" fullWidth>
                                                อัพโหลดไฟล์
                                            </Button>
                                        </label>
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>
                    ))}
                    {index > 0 && (
                        <Box sx={{ display: 'flex', justifyContent: 'end', pt: 1, pr: 1 }}>
                            <Button variant="outlined" color="error" onClick={() => onRemoveVehicle(index)}>
                                ลบรถคันนี้
                            </Button>
                        </Box>
                    )}
                </Box>
            ))}

            {/* ปุ่มเพิ่มรถ */}
            <Button variant="contained" onClick={onAddVehicle} sx={{ width: '100%', backgroundColor: '#0e215a', }}>
                เพิ่มรถคันใหม่
            </Button>
        </AccordionDetails>
    );
};

VehicleInfo.propTypes = {
    formData: PropTypes.shape({
        vehicles: PropTypes.arrayOf(
            PropTypes.shape({
                licensePlate: PropTypes.string.isRequired,
                province: PropTypes.string.isRequired,
                vehicleType: PropTypes.string.isRequired,
                vehicleColor: PropTypes.string.isRequired,
                files: PropTypes.object.isRequired
            })
        ).isRequired
    }).isRequired,
    errors: PropTypes.shape({
        vehicles: PropTypes.arrayOf(
            PropTypes.shape({
                licensePlate: PropTypes.string,
                province: PropTypes.string,
                vehicleType: PropTypes.string,
                vehicleColor: PropTypes.string,
                files: PropTypes.object
            })
        )
    }).isRequired,
    onChange: PropTypes.func.isRequired,
    onFileChange: PropTypes.func.isRequired,
    onAddVehicle: PropTypes.func.isRequired,
    provinceOptions: PropTypes.arrayOf(
        PropTypes.shape({
            value: PropTypes.string,
            label: PropTypes.string
        })
    ),
    brandOptions: PropTypes.arrayOf(
        PropTypes.shape({
            value: PropTypes.string,
            label: PropTypes.string,
            uuid: PropTypes.string
        })
    ),
    documentRequirements: PropTypes.object.isRequired,
    selectedType: PropTypes.string.isRequired
};

export default VehicleInfo;
