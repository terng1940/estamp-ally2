import React, { useRef, useState, useEffect } from 'react';
import { useStores } from 'contexts/StoreContext';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LooksOneIcon from '@mui/icons-material/LooksOne';
import LooksTwoIcon from '@mui/icons-material/LooksTwo';
import Looks3Icon from '@mui/icons-material/Looks3';
import Typography from '@mui/material/Typography';
import PersonalInfo from './personalInfo';
import VehicleInfo from './vehicleInfo';
import AddressInfo from './addressInfo';
import { validateForm } from './validation';
import { initialFormData, initialErrors } from './constants';
import { handleChange, handleFileChange } from './formHandlers';
import { SubscribeMonthlyMembershipRequestDto } from 'dto/subscribe-monthly-member-ship/SubscribeMonthlyMembershipRequestDto';
import { UploadFileDto } from 'dto/subscribe-monthly-member-ship/UploadFileDto';
import { MemberInfoDto } from 'dto/pending-subscription-payments/MemberInfoDto';
import { DocumentRequiredDto } from 'dto/subscribe-monthly-member-ship/DocumentRequiredDto';
import { getParkUuid } from 'utils/crypto';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

const SubscribeMonthlyMembership = () => {
    const {
        brandAllApiStore,
        documentRequiredApiStore,
        provinceAllApiStore,
        uploadFileApiStore,
        uploadFileStateStore,
        subscribeMonthlyApiStore,
        subscribeMonthlyStateStore,
        vehicleTypeApiStore,
        memberInfoApiStore
    } = useStores();
    const [formData, setFormData] = useState(initialFormData);
    const [errors, setErrors] = useState(initialErrors);
    const [provinceOptions, setProvinceOptions] = useState([]);
    const [brandOptions, setBrandOptions] = useState([]);
    const [documentRequirements, setDocumentRequirements] = useState({
        MEMBER: [],
        JURISTIC: []
    });
    const [vehicleTypes, setVehicleTypes] = useState([]);
    const [loadingProvinces, setLoadingProvinces] = useState(true);
    const [loadingVehicleTypes, setLoadingVehicleTypes] = useState(true);

    const handleFormChange = (e) => {
        handleChange(e, formData, setFormData, errors, setErrors, provinceOptions, formData.customerTypeCode);
    };

    const handleFormFileChange = (e, fileName) => {
        handleFileChange(e, fileName, setFormData, setErrors);
    };
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [expandedPanel, setExpandedPanel] = useState('personal');
    const personalRef = useRef(null);
    const vehicleRef = useRef(null);
    const addressRef = useRef(null);
    const parkUuid = getParkUuid();
    const [isSearching, setIsSearching] = useState(false);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success'
    });

    const isFormComplete = () => {
        if (!formData.idNumber?.trim()) return false;
        if (!formData.thaiName?.trim()) return false;
        if (!formData.thaisurName?.trim()) return false;
        if (!formData.phoneNumber?.trim()) return false;

        if (!formData.vehicles || formData.vehicles.length === 0) return false;

        for (let i = 0; i < formData.vehicles.length; i++) {
            const vehicle = formData.vehicles[i];

            if (!vehicle.licensePlate?.trim()) return false;
            if (!vehicle.province) return false;
            if (!vehicle.vehicleType) return false;
            if (!vehicle.vehicleColor?.trim()) return false;

            const requiredDocs = documentRequirements[formData.customerTypeCode]?.filter((doc) => doc.required) || [];
            for (const doc of requiredDocs) {
                if (!vehicle.files?.[doc.key]) return false;
            }
        }

        if (!formData.addressNo?.trim()) return false;
        if (!formData.province) return false;
        if (!formData.district) return false;
        if (!formData.subDistrict) return false;
        if (!formData.postalCode?.trim()) return false;

        if (formData.taxId?.trim()) {
            if (!formData.workHouseNo?.trim()) return false;
            if (!formData.companyName?.trim()) return false;
            if (!formData.workProvince) return false;
            if (!formData.workDistrict) return false;
            if (!formData.workSubDistrict) return false;
            if (!formData.workPostalCode?.trim()) return false;
        }

        return true;
    };

    const handleSearchIdNumber = async (idNumber) => {
        if (!idNumber || idNumber.length !== 13) return;
        if (formData.customerTypeCode !== 'JURISTIC') return;
        if (formData.idType !== 'thaiId') return;
        if (isSearching) return;

        setIsSearching(true);
        try {
            const body = new MemberInfoDto({
                parkUuid: getParkUuid(),
                vehicleTypeCode: 'CAR',
                cardId: idNumber
            });

            const result = await memberInfoApiStore.handleMemberInfoService(body);

            if (!result.error && result.response?.data) {
                const data = result.response.data;

                setFormData((prev) => ({
                    ...prev,
                    count1: data.regis_vehicle_limit ?? prev.count1,
                    count2: data.conc_vehicle_limit ?? prev.count2
                }));
            }
        } finally {
            setIsSearching(false);
        }
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const { valid, errors: newErrors } = validateForm(formData, documentRequirements);

        setErrors(newErrors);
        if (!valid) {
            if (newErrors.idNumber || newErrors.thaiName || newErrors.englishName || newErrors.idType || newErrors.phoneNumber) {
                setExpandedPanel('personal');
                personalRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else if (
                newErrors.vehicles?.some(
                    (vehicleError) =>
                        vehicleError.licensePlate ||
                        vehicleError.province ||
                        vehicleError.vehicleType ||
                        vehicleError.vehicleColor ||
                        Object.values(vehicleError.files || {}).some((fileError) => fileError)
                )
            ) {
                setExpandedPanel('vehicle');
                vehicleRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else if (
                newErrors.addressNo ||
                newErrors.province ||
                newErrors.district ||
                newErrors.subDistrict ||
                newErrors.postalCode ||
                (formData.taxId?.trim() &&
                    (newErrors.workHouseNo ||
                        newErrors.companyName ||
                        newErrors.workProvince ||
                        newErrors.workDistrict ||
                        newErrors.workSubDistrict ||
                        newErrors.workPostalCode))
            ) {
                setExpandedPanel('address');
                addressRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            setIsSubmitting(false);
            return;
        }

        try {
            const vehicleFiles = {};
            for (let vehicleIndex = 0; vehicleIndex < formData.vehicles.length; vehicleIndex++) {
                const vehicle = formData.vehicles[vehicleIndex];
                const docs = documentRequirements[formData.customerTypeCode] || [];

                for (let i = 0; i < docs.length; i++) {
                    const doc = docs[i];
                    const file = vehicle.files?.[doc.key];

                    if (file) {
                        try {
                            const uploadDto = new UploadFileDto({
                                file: file,
                                parkUuid: parkUuid,
                                documentTypeUuid: doc.uuid
                            });
                            const formDataToSend = uploadDto.toFormData();
                            const uploadResult = await uploadFileApiStore.handleUploadfileService(formDataToSend);
                            if (uploadResult.error) {
                                setSnackbar({
                                    open: true,
                                    message: `อัพโหลดไฟล์ล้มเหลว`,
                                    severity: 'error'
                                });
                                setIsSubmitting(false);
                                return;
                            }
                            uploadFileStateStore.updateUploadFileList(uploadResult);
                            uploadFileStateStore.updateTotal(uploadResult);
                            const responseData = uploadResult.response?.data;
                            const fileUuid = responseData?.member_file_uuid || responseData?.uuid;

                            if (fileUuid) {
                                const fileKey = `vehicle_${vehicleIndex}_${doc.key}`;
                                vehicleFiles[fileKey] = fileUuid;
                            } else {
                                setSnackbar({
                                    open: true,
                                    message: 'อัพโหลดไฟล์ล้มเหลว',
                                    severity: 'error'
                                });
                                setIsSubmitting(false);
                                return;
                            }
                        } catch (uploadError) {
                            setSnackbar({
                                open: true,
                                message: `อัพโหลดไฟล์ล้มเหลว`,
                                severity: 'error'
                            });
                            setIsSubmitting(false);
                            return;
                        }
                    }
                }
            }

            const registrationDto = new SubscribeMonthlyMembershipRequestDto(
                formData,
                parkUuid,
                vehicleFiles,
                provinceOptions,
                brandOptions,
                documentRequirements,
                vehicleTypes
            );
            const requestBody = registrationDto.toJSON();
            const result = await subscribeMonthlyApiStore.handleSubscribeMonthlyService(requestBody);
            const response = result?.response || {};
            const error = result?.error || {};

            if (response.status === true) {
                setSnackbar({
                    open: true,
                    message: '✅ ส่งข้อมูลสำเร็จ!',
                    severity: 'success'
                });

                subscribeMonthlyStateStore.updateSubscribeMonthlyList(result);
                subscribeMonthlyStateStore.updateTotal(result);

                setFormData(initialFormData);
                setErrors(initialErrors);
                setExpandedPanel('personal');
                setIsSubmitting(false);
                return;
            }

            const statusCode = response.status_code ?? error.statusCode ?? null;
            const messageCode = response.message_code ?? error.messageCode ?? null;

            if (statusCode !== null) {
                let message = 'ส่งข้อมูลล้มเหลว';

                if (statusCode === 400) {
                    if (messageCode === 'CUSTOMER_TYPE_CHANGE_NOT_ALLOWED') {
                        message = 'ไม่อนุญาตให้เปลี่ยนประเภทลูกค้า';
                    } else if (messageCode === 'VEHICLE_LIMIT_BELOW_REGISTERED') {
                        message = 'จำนวนรถเกินขีดจำกัดที่อนุญาตแล้ว';
                    } else if (messageCode === 'VEHICLE_TYPE_MAX_LIMIT') {
                        message = 'ไม่สามารถลงทะเบียนได้ เนื่องจากจำนวนประเภทรถเกินกำหนด';
                    }
                } else if (statusCode === 409) {
                    message = 'มีการลงทะเบียนในระบบอยู่แล้ว';
                } else if (statusCode === 401) {
                    message = 'กรุณาเข้าสู่ระบบใหม่';
                } else if (statusCode === 403) {
                    message = 'ไม่มีสิทธิ์ใช้งานฟังก์ชันนี้';
                } else if (statusCode === 500) {
                    message = 'เกิดข้อผิดพลาดในระบบ';
                }

                setSnackbar({
                    open: true,
                    message,
                    severity: 'error'
                });

                setIsSubmitting(false);
                return;
            }

            setSnackbar({
                open: true,
                message: 'เกิดข้อผิดพลาดในการส่งข้อมูล',
                severity: 'error'
            });
            setIsSubmitting(false);
        } catch (error) {
            setSnackbar({
                open: true,
                message: 'เกิดข้อผิดพลาดในการส่งข้อมูล',
                severity: 'error'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleAddVehicle = () => {
        setFormData((prevState) => ({
            ...prevState,
            vehicles: [
                ...prevState.vehicles,
                {
                    licensePlate: '',
                    province: '',
                    vehicleType: '',
                    vehicleColor: '',
                    files: {}
                }
            ]
        }));

        setErrors((prev) => ({
            ...prev,
            vehicles: [
                ...prev.vehicles,
                {
                    licensePlate: '',
                    province: '',
                    vehicleType: '',
                    vehicleColor: '',
                    files: {}
                }
            ]
        }));
    };

    const handleRemoveVehicle = (index) => {
        setFormData((prevState) => ({
            ...prevState,
            vehicles: prevState.vehicles.filter((_, i) => i !== index)
        }));

        setErrors((prev) => ({
            ...prev,
            vehicles: prev.vehicles.filter((_, i) => i !== index)
        }));
    };

    const handleCloseSnackbar = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setSnackbar({ ...snackbar, open: false });
    };

    const isPersonalComplete = () => {
        return formData.idNumber?.trim() && formData.thaiName?.trim() && formData.thaisurName?.trim() && formData.phoneNumber?.trim();
    };

    const isVehicleComplete = () => {
        if (!isPersonalComplete()) return false;
        if (!formData.vehicles?.length) return false;

        const requiredDocs = documentRequirements[formData.customerTypeCode] || [];

        return formData.vehicles.every((vehicle) => {
            if (!(vehicle.licensePlate?.trim() && vehicle.province && vehicle.vehicleType && vehicle.vehicleColor?.trim())) return false;

            const required = requiredDocs.filter((d) => d.required);
            return required.every((doc) => vehicle.files?.[doc.key]);
        });
    };

    const validatePersonalImmediately = () => {
        let personalErrors = {};

        if (!formData.idNumber?.trim()) personalErrors.idNumber = 'กรุณากรอกเลขบัตรประชาชนหรือหนังสือเดินทาง';
        if (!formData.thaiName?.trim()) personalErrors.thaiName = 'กรุณากรอกชื่อ (ไทย)';
        if (!formData.thaisurName?.trim()) personalErrors.thaisurName = 'กรุณากรอกนามสกุล (ไทย)';
        if (!formData.phoneNumber?.trim()) personalErrors.phoneNumber = 'กรุณากรอกหมายเลขโทรศัพท์';

        setErrors((prev) => ({
            ...prev,
            ...personalErrors
        }));
    };

    const validateVehicleImmediately = () => {
        const newVehicleErrors = [...errors.vehicles];

        formData.vehicles?.forEach((vehicle, index) => {
            if (!vehicle.licensePlate?.trim()) newVehicleErrors[index].licensePlate = 'กรุณากรอกป้ายทะเบียน';
            if (!vehicle.province) newVehicleErrors[index].province = 'กรุณาเลือกจังหวัด';
            if (!vehicle.vehicleType) newVehicleErrors[index].vehicleType = 'กรุณาเลือกประเภทรถ';
            if (!vehicle.vehicleColor?.trim()) newVehicleErrors[index].vehicleColor = 'กรุณากรอกสีรถ';
        });

        setErrors((prev) => ({
            ...prev,
            vehicles: newVehicleErrors
        }));
    };

    useEffect(() => {
        const id = formData.idNumber?.trim();

        if (formData.idType === 'thaiId' && id.length === 13) {
            const timer = setTimeout(() => {
                handleSearchIdNumber(id);
            }, 600);

            return () => clearTimeout(timer);
        }
    }, [formData.idNumber, formData.idType]);

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                setLoadingProvinces(true);
                setLoadingVehicleTypes(true);
                const memberDto = new DocumentRequiredDto({
                    customer_type_code: 'MEMBER',
                    park_uuid: parkUuid
                });
                const juristicDto = new DocumentRequiredDto({
                    customer_type_code: 'JURISTIC',
                    park_uuid: parkUuid
                });

                const [provinceResult, brandResult, memberDocsResult, juristicDocsResult, vehicleTypeResult] = await Promise.all([
                    provinceAllApiStore.handleProvinceAllService({ sort_lang: 'th' }),
                    brandAllApiStore.handlebrandAllService({ sort_lang: 'th' }),
                    documentRequiredApiStore.handleDocumentRequiredService(memberDto),
                    documentRequiredApiStore.handleDocumentRequiredService(memberDto),
                    vehicleTypeApiStore.handleVehicleTypeIDService({ vehicle_type_code: 'CAR' })
                ]);

                if (!provinceResult.error) {
                    const provinceOptions = (provinceResult.response?.data || []).map((province) => ({
                        label: province.name_th,
                        value: province.uuid,
                        districts: (province.district || []).map((district) => ({
                            label: district.name_th,
                            value: district.uuid,
                            subDistricts: (district.sub_district || []).map((sub) => ({
                                label: sub.name_th,
                                value: sub.uuid,
                                zipCodes: (sub.zip_code || []).map((z) => ({
                                    uuid: z.uuid,
                                    zip_code: z.zip_code
                                }))
                            }))
                        }))
                    }));
                    setProvinceOptions(provinceOptions);
                }

                if (!brandResult.error) {
                    const brandOptions = (brandResult.response?.data || []).map((brand) => ({
                        label: brand.name_th,
                        value: brand.uuid,
                        code: brand.code,
                        uuid: brand.uuid
                    }));
                    setBrandOptions(brandOptions);
                }

                const getDocumentData = (result) => {
                    if (result.error) return [];

                    const data = result.response?.data || result.data || result;
                    return Array.isArray(data) ? data : [];
                };

                const memberDocsData = getDocumentData(memberDocsResult);
                const juristicDocsData = getDocumentData(juristicDocsResult);

                setDocumentRequirements({
                    MEMBER: memberDocsData.map((doc) => ({
                        label: doc.document_type?.name_th || doc.name_th || 'ไม่ระบุ',
                        key: doc.document_type?.code || doc.code || 'unknown',
                        uuid: doc.document_type?.uuid || '',
                        required: doc.is_mandatory || false
                    })),
                    JURISTIC: juristicDocsData.map((doc) => ({
                        label: doc.document_type?.name_th || doc.name_th || 'ไม่ระบุ',
                        key: doc.document_type?.code || doc.code || 'unknown',
                        uuid: doc.document_type?.uuid || '',
                        required: doc.is_mandatory || false
                    }))
                });

                if (!vehicleTypeResult.error) {
                    const vehicleUuid = vehicleTypeResult.response?.uuid || vehicleTypeResult.uuid;
                    if (vehicleUuid) {
                        setVehicleTypes([
                            {
                                uuid: vehicleUuid,
                                name_th: 'รถยนต์'
                            }
                        ]);
                    }
                }
            } catch (error) {
                setDocumentRequirements({
                    MEMBER: [],
                    JURISTIC: []
                });
                setProvinceOptions([]);
                setBrandOptions([]);
                setVehicleTypes([]);
            } finally {
                setLoadingProvinces(false);
                setLoadingVehicleTypes(false);
            }
        };

        fetchAllData();
    }, []);

    return (
        <Container maxWidth="md" sx={{ px: { xs: 0, md: 2 }, py: 1 }}>
            <Paper
                elevation={3}
                sx={{
                    p: { xs: 0, md: 2 }
                }}
            >
                <form onSubmit={handleFormSubmit}>
                    <div ref={personalRef}>
                        <Accordion
                            expanded={expandedPanel === 'personal'}
                            onChange={() => setExpandedPanel((prev) => (prev === 'personal' ? null : 'personal'))}
                        >
                            <AccordionSummary
                                expandIcon={<ExpandMoreIcon />}
                                aria-controls="panel1-content"
                                id="panel1-header"
                                sx={{
                                    padding: '0px 20px',
                                    backgroundColor: '#fafcff',
                                    borderRadius: '25px',
                                    margin: '5px 0',
                                    boxShadow: `
                                    8px 8px 16px #e8f0f7,
                                    -8px -8px 16px #ffffff
                                `,
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        boxShadow: `
                                        4px 4px 8px #e8f0f7,
                                        -4px -4px 8px #ffffff
                                    `,
                                        transform: 'translateY(2px)'
                                    }
                                }}
                            >
                                <LooksOneIcon />
                                <Typography
                                    variant="h4"
                                    component="h2"
                                    gutterBottom
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        m: 0
                                    }}
                                >
                                    ข้อมูลส่วนตัว
                                </Typography>
                            </AccordionSummary>
                            <PersonalInfo
                                formData={formData}
                                errors={errors}
                                onChange={handleFormChange}
                                onSearchIdNumber={handleSearchIdNumber}
                            />
                        </Accordion>
                    </div>

                    <div ref={vehicleRef}>
                        <Accordion
                            expanded={expandedPanel === 'vehicle'}
                            onChange={() => {
                                if (!isPersonalComplete()) {
                                    validatePersonalImmediately();
                                    setSnackbar({
                                        open: true,
                                        message: 'กรุณากรอกข้อมูลส่วนตัวให้ครบก่อน',
                                        severity: 'warning'
                                    });
                                    return;
                                }
                                setExpandedPanel((prev) => (prev === 'vehicle' ? null : 'vehicle'));
                            }}
                        >
                            <AccordionSummary
                                expandIcon={<ExpandMoreIcon />}
                                aria-controls="panel2-content"
                                id="panel2-header"
                                sx={{
                                    padding: '0px 20px',
                                    backgroundColor: '#f3f9ff',
                                    borderRadius: '25px',
                                    margin: '5px 0',
                                    boxShadow: `
                                    8px 8px 16px #dde7f2,
                                    -8px -8px 16px #ffffff
                                `,
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        boxShadow: `
                                        4px 4px 8px #dde7f2,
                                        -4px -4px 8px #ffffff
                                    `,
                                        transform: 'translateY(2px)'
                                    }
                                }}
                            >
                                <LooksTwoIcon />
                                <Typography
                                    variant="h4"
                                    component="h2"
                                    gutterBottom
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        m: 0
                                    }}
                                >
                                    ข้อมูลทะเบียนรถ
                                </Typography>
                            </AccordionSummary>
                            <VehicleInfo
                                formData={formData}
                                errors={errors}
                                onChange={handleFormChange}
                                onFileChange={handleFormFileChange}
                                onAddVehicle={handleAddVehicle}
                                onRemoveVehicle={handleRemoveVehicle}
                                provinceOptions={provinceOptions}
                                brandOptions={brandOptions}
                                documentRequirements={documentRequirements}
                                selectedType={formData.customerTypeCode}
                            />
                        </Accordion>
                    </div>

                    <div ref={addressRef}>
                        <Accordion
                            expanded={expandedPanel === 'address'}
                            onChange={() => {
                                if (!isVehicleComplete()) {
                                    validateVehicleImmediately();
                                    setSnackbar({
                                        open: true,
                                        message: 'กรุณากรอกข้อมูลรถให้ครบก่อน',
                                        severity: 'warning'
                                    });
                                    return;
                                }
                                setExpandedPanel((prev) => (prev === 'address' ? null : 'address'));
                            }}
                        >
                            <AccordionSummary
                                expandIcon={<ExpandMoreIcon />}
                                aria-controls="panel3-content"
                                id="panel3-header"
                                sx={{
                                    padding: '0px 20px',
                                    backgroundColor: '#fafcff',
                                    borderRadius: '25px',
                                    margin: '5px 0',
                                    boxShadow: `
                                    8px 8px 16px #e8f0f7,
                                    -8px -8px 16px #ffffff
                                `,
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        boxShadow: `
                                        4px 4px 8px #e8f0f7,
                                        -4px -4px 8px #ffffff
                                    `,
                                        transform: 'translateY(2px)'
                                    }
                                }}
                            >
                                <Looks3Icon />
                                <Typography
                                    variant="h4"
                                    component="h2"
                                    gutterBottom
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        m: 0
                                    }}
                                >
                                    ที่อยู่ปัจจุบัน
                                </Typography>
                            </AccordionSummary>
                            <AddressInfo
                                formData={formData}
                                errors={errors}
                                onChange={handleFormChange}
                                provinceOptions={provinceOptions}
                            />
                        </Accordion>
                    </div>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 0, pr: { xs: '0px', md: '19px' } }}>
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            size="large"
                            disabled={!isFormComplete() || isSubmitting || loadingProvinces || loadingVehicleTypes}
                            sx={{
                                backgroundColor: '#0e215a',
                                mt: '10px',
                                padding: '8px 16px',
                                minWidth: '120px',
                                width: { xs: '100%', md: '24%' }
                            }}
                        >
                            {isSubmitting ? 'กำลังส่งข้อมูล...' : 'ส่งข้อมูล'}
                        </Button>
                    </Box>
                </form>
            </Paper>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} variant="filled" sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default SubscribeMonthlyMembership;
