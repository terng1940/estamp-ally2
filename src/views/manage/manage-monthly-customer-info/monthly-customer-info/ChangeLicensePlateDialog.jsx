import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Grid from '@mui/material/Grid';

import 'dayjs/locale/th';

function ChangeLicensePlateDialog({ open, onClose, onConfirm, data, provinceOptions = [], brandOptions = []}) {
    const [formValues, setFormValues] = useState({
        plateNumber: '',
        plateProvince: null,
        carBrand: null,
        carColor: '',
        reason: ''
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (open && data) {
            const initialProvince = provinceOptions.find((p) => p.label === data.plateProvince) || null;
            const initialBrand = brandOptions.find((b) => b.label === data.carBrand) || null;

            setFormValues({
                plateNumber: data.plateNumber || '',
                plateProvince: initialProvince,
                carBrand: initialBrand,
                carColor: data.carColor || '',
                reason: ''
            });
            setErrors({});
        }
    }, [open, data, provinceOptions, brandOptions]);

    const handleConfirm = () => {
        const newErrors = {};

        if (!formValues.plateNumber?.trim()) {
            newErrors.plateNumber = 'กรุณากรอกทะเบียนรถ';
        }
        if (!formValues.plateProvince) {
            newErrors.plateProvince = 'กรุณาเลือกจังหวัด';
        }
        if (!formValues.carBrand) {
            newErrors.carBrand = 'กรุณาเลือกยี่ห้อรถ';
        }
        if (!formValues.carColor?.trim()) {
            newErrors.carColor = 'กรุณากรอกสีรถ';
        }
        if (!formValues.reason?.trim()) {
            newErrors.reason = 'กรุณาระบุเหตุผล';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const payload = {
            vehicle_uuid: data?.vehicleUuid,
            vehicle_type_uuid: data?.vehicleTypeUuid,
            plate_number: formValues?.plateNumber,
            plate_province_uuid: formValues?.plateProvince.value,
            car_brand_uuid: formValues?.carBrand?.value,
            car_color: formValues?.carColor,
            reason: formValues?.reason
        };
        onConfirm(payload);
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <DialogTitle sx={{ fontSize: '1.3rem', fontWeight: 'bold' }}>ยืนยันการแก้ไขป้ายทะเบียน</DialogTitle>

            <DialogContent sx={{ pt: 2 }}>
                <Grid container spacing={2} sx={{ mt: 1 }}>
                    {/* License Plate */}
                    <Grid item xs={12} md={6}>
                        <TextField
                            fullWidth
                            label="ทะเบียนรถ"
                            value={formValues.plateNumber}
                            onChange={(e) => {
                                setFormValues({ ...formValues, plateNumber: e.target.value });
                                if (errors.plateNumber) setErrors({ ...errors, plateNumber: null });
                            }}
                            placeholder="กรุณากรอกทะเบียน"
                            size="small"
                            error={!!errors.plateNumber}
                            helperText={errors.plateNumber}
                        />
                    </Grid>

                    {/* Province */}
                    <Grid item xs={12} md={6}>
                        <Autocomplete
                            options={provinceOptions}
                            getOptionLabel={(option) => option.label || ''}
                            value={formValues.plateProvince}
                            onChange={(event, newValue) => {
                                setFormValues({ ...formValues, plateProvince: newValue });
                                if (errors.plateProvince) setErrors({ ...errors, plateProvince: null });
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="จังหวัด"
                                    size="small"
                                    error={!!errors.plateProvince}
                                    helperText={errors.plateProvince}
                                />
                            )}
                            isOptionEqualToValue={(option, value) => option.value === value.value}
                        />
                    </Grid>

                    {/* Brand */}
                    <Grid item xs={12} md={6}>
                        <Autocomplete
                            options={brandOptions}
                            getOptionLabel={(option) => option.label || ''}
                            value={formValues.carBrand}
                            onChange={(event, newValue) => {
                                setFormValues({ ...formValues, carBrand: newValue });
                                if (errors.carBrand) setErrors({ ...errors, carBrand: null });
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="ยี่ห้อรถ"
                                    size="small"
                                    error={!!errors.carBrand}
                                    helperText={errors.carBrand}
                                />
                            )}
                            isOptionEqualToValue={(option, value) => option.value === value.value}
                        />
                    </Grid>

                    {/* Color */}
                    <Grid item xs={12} md={6}>
                        <TextField
                            fullWidth
                            label="สีรถ"
                            value={formValues.carColor}
                            onChange={(e) => {
                                setFormValues({ ...formValues, carColor: e.target.value });
                                if (errors.carColor) setErrors({ ...errors, carColor: null });
                            }}
                            placeholder="กรุณากรอกสีของรถ"
                            size="small"
                            error={!!errors.carColor}
                            helperText={errors.carColor}
                        />
                    </Grid>

                    {/* Reason (เพิ่มช่องนี้เพื่อให้ครบตาม JSON ที่ต้องการ) */}
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="เหตุผลในการแก้ไข"
                            value={formValues.reason}
                            onChange={(e) => {
                                setFormValues({ ...formValues, reason: e.target.value });
                                if (errors.reason) setErrors({ ...errors, reason: null });
                            }}
                            placeholder="เช่น กรอกข้อมูลผิด, เปลี่ยนป้ายทะเบียน"
                            size="small"
                            error={!!errors.reason}
                            helperText={errors.reason}
                        />
                    </Grid>
                </Grid>
            </DialogContent>

            <DialogActions sx={{ justifyContent: 'end', pb: 2, pr: 2 }}>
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
                    onClick={handleConfirm}
                >
                    ยืนยัน
                </Button>
            </DialogActions>
        </Dialog>
    );
}

ChangeLicensePlateDialog.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onConfirm: PropTypes.func.isRequired,
    data: PropTypes.shape({
        vehicleUuid: PropTypes.string,
        vehicleTypeUuid: PropTypes.string,
        plateNumber: PropTypes.string,
        plateProvince: PropTypes.string,
        carBrand: PropTypes.string,
        carColor: PropTypes.string
    }),
    provinceOptions: PropTypes.array,
    brandOptions: PropTypes.array
};

export default ChangeLicensePlateDialog;
