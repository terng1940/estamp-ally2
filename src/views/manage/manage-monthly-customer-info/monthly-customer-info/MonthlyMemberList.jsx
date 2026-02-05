import React, { useState } from 'react';
import { useStores } from 'contexts/StoreContext';
import { observer } from 'mobx-react-lite';
import { getMemberRegistrationStatus } from 'utils/util';
import { DeactivateRegisterationDto } from 'dto/monthly-docment/DeactivateRegisterationDto';
import { EditStartParkingDto } from 'dto/monthly-docment/EditStartParkingDto';
import { ChangeLicenseDto } from 'dto/monthly-docment/ChangeLicenseDto';
import { getParkUuid } from 'utils/crypto';

import Link from '@mui/material/Link';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import IconButton from '@mui/material/IconButton';

import RenewMemberDialog from './RenewMemberDialog';
import CancelLicenseDialog from './CancelLicenseDialog';
import EditStartParkingDialog from './EditStartParkingDialog';
import ChangeLicensePlateDialog from './ChangeLicensePlateDialog';
import EditFileDocumentDialog from './EditFileDocument';
import DocumentViewer from 'views/components/dialog/DocumentViewer';

import dayjs from 'dayjs';
import 'dayjs/locale/th';
import { useEffect } from 'react';
dayjs.locale('th');

function MonthlyMemberList(props) {
    const { deactivateRegistrationApiStore, editStartParkingApiStore, provinceAllApiStore, brandAllApiStore, editLicensePlateApiStore } =
        useStores();
    const { refresh, record } = props;
    const original = record?.original ?? {};
    const registrations = original?.member_registration ?? [];
    const expiresDate = original?.expires_date;
    const targetDate = record.targetDate;
    const [openRenewDialog, setOpenRenewDialog] = useState(false);
    const [openDocument, setOpenDocument] = useState(false);
    const [documentSrc, setDocumentSrc] = useState(null);
    const [documentTitle, setDocumentTitle] = useState('');
    const [openCancelDialog, setOpenCancelDialog] = useState(false);
    const [editParking, setEditParking] = useState(false);
    const [selectDate, setSelectDate] = useState(null);
    const [openChangeDialog, setOpenChangeDialog] = useState(false);
    const [provinceOptions, setProvinceOptions] = useState([]);
    const [brandOptions, setBrandOptions] = useState([]);
    const [openEditFileModal, setOpenEditFileModal] = useState(false);
    const [editFileData, setEditFileData] = useState({
        parkUuid: '',
        typeDoc: '',
        title: '',
        docUuid: ''
    });

    const [chnageLicense, setChangeLicense] = useState({
        plateNumber: null,
        vehicleUuid: null,
        vehicleTypeUuid: null,
        regisMasterUuid: null
    });

    const [selectedLicenseUuid, setSelectedLicenseUuid] = useState({
        plateNumber: null,
        fistName: null,
        LastName: null,
        uuid: null
    });
    const [editConfig, setEditConfig] = useState({
        uuid: null,
        baseDate: null
    });
    const [alertState, setAlertState] = useState({
        open: false,
        message: '',
        severity: 'success' // 'success' | 'error' | 'warning' | 'info'
    });

    const handleOpenEditFile = (typeDoc, docUuid, title) => {
        const parkUuid = getParkUuid();
        setEditFileData({ parkUuid, title, typeDoc, docUuid });
        setOpenEditFileModal(true);
    };

    const handleCloseAlert = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setAlertState({ ...alertState, open: false });
    };

    const getRenewalStatus = (expiresDate) => {
        if (!expiresDate) return { label: '-', color: 'grey' };
        const now = new Date();
        const expiry = new Date(expiresDate);
        now.setHours(0, 0, 0, 0);
        expiry.setHours(0, 0, 0, 0);

        const warningStart = new Date(expiry);
        warningStart.setDate(expiry.getDate() - 7);

        const graceEnd = new Date(expiry);
        graceEnd.setDate(expiry.getDate() + 7);

        if (now > graceEnd) return { label: 'หมดอายุแล้ว', color: '#f44336' };
        if (now >= warningStart) return { label: 'ใกล้หมดอายุ', color: '#ff9800' };
        return { label: 'พร้อมใช้งาน', color: '#4caf50' };
    };

    const renewalStatus = getRenewalStatus(expiresDate);
    const handleDocumentPreview = (url, title) => {
        if (!url) return;

        const lower = url.toLowerCase();
        const isPDF = lower.endsWith('.pdf');

        if (isPDF) {
            window.open(url, '_blank');
            return;
        }

        setDocumentSrc(url);
        setDocumentTitle(title);
        setOpenDocument(true);
    };

    const handleOpenRenew = () => {
        setOpenRenewDialog(true);
    };

    const handleSelectDate = (uuid) => {
        if (!targetDate) return;

        const baseRefDate = dayjs(targetDate);
        const minDateCalc = baseRefDate.add(1, 'day');

        setSelectDate(minDateCalc);
        setEditConfig({
            uuid: uuid,
            baseDate: baseRefDate
        });

        setEditParking(true);
    };

    const CanceLicensePlate = async (memberRegisMasterUuid) => {
        const body = new DeactivateRegisterationDto({
            regisMasterUuid: memberRegisMasterUuid
        });
        const result = await deactivateRegistrationApiStore.handleDeactivateRegistrationApiStore(body);
        const { error } = result;
        if (error) {
            return;
        }
        refresh?.();
    };

    const ChangeLicensePlate = async (payload) => {
        const body = new ChangeLicenseDto({
            vehicleUuid: payload.vehicle_uuid,
            vehicleTypeUuid: payload.vehicle_type_uuid,
            plateNumber: payload.plate_number,
            plateProvinceUuid: payload.plate_province_uuid,
            carBrandUuid: payload.car_brand_uuid,
            carColor: payload.car_color,
            reason: payload.reason
        });

        const result = await editLicensePlateApiStore.handleEditLicensePlateService(body);

        const { error, message } = result;

        if (error) {
            setAlertState({
                open: true,
                message: message || 'เกิดข้อผิดพลาดในการแก้ไขป้ายทะเบียน',
                severity: 'error'
            });
            return;
        }

        setAlertState({
            open: true,
            message: 'แก้ไขข้อมูลป้ายทะเบียนเรียบร้อยแล้ว',
            severity: 'success'
        });

        refresh?.();
    };

    const EditStartParking = async () => {
        const body = new EditStartParkingDto({
            memberUuid: editConfig.uuid,
            startDate: selectDate ? selectDate.format('YYYY-MM-DD') : null
        });

        const result = await editStartParkingApiStore.handleEditStartParkingService(body);
        const { error, message } = result;
        if (error) {
            setAlertState({
                open: true,
                message: message || 'เกิดข้อผิดพลาดในการแก้ไขข้อมูล',
                severity: 'error'
            });
            return;
        }

        setAlertState({
            open: true,
            message: 'แก้ไขวันที่เริ่มจอดเรียบร้อยแล้ว',
            severity: 'success'
        });

        refresh?.();
        setEditParking(false);
    };

    const formatAddress = (addr) => {
        if (!addr) return '-';
        const parts = [
            addr.address_no,
            addr.village,
            addr.village_no,
            addr.alley,
            addr.street,
            addr.sub_district,
            addr.district,
            addr.province,
            addr.zip_code
        ].filter(Boolean);
        return parts.join(' ');
    };

    const parkingMinDate = editConfig.baseDate ? editConfig.baseDate.add(1, 'day') : null;
    const parkingMaxDate = editConfig.baseDate ? editConfig.baseDate.add(7, 'day') : null;

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const [provinceResult, brandResult] = await Promise.all([
                    provinceAllApiStore.handleProvinceAllService({ sort_lang: 'th' }),
                    brandAllApiStore.handlebrandAllService({ sort_lang: 'th' })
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
            } catch (error) {
                setProvinceOptions([]);
                setBrandOptions([]);
            }
        };

        fetchAllData();
    }, []);

    return (
        <Box sx={{ padding: 0 }}>
            <Box
                sx={{
                    p: 0,
                    overflow: 'visible'
                }}
            >
                {registrations
                    .filter((reg) => (reg?.status ?? '-') !== 'DEACTIVATED')
                    .map((reg, index) => {
                        const vehicle = reg?.vehicle;
                        const detail = reg?.member_registration_detail;
                        const idCardDoc = reg?.member_documents?.find((doc) => doc.document_type?.code === 'COPY_ID_CARD');
                        const idCardUrl = idCardDoc?.member_file?.path ?? null;
                        const idCardName = idCardDoc?.member_file?.name ?? null;
                        const idCardUuid = idCardDoc?.uuid ?? null;
                        const idCardTypeUuid = idCardDoc?.document_type?.uuid ?? null;
                        const regStatus = reg?.status ?? '-';
                        if (regStatus === 'DEACTIVATED') {
                            return null;
                        }
                        const statusInfo = getMemberRegistrationStatus(regStatus);

                        const vehicleRegDoc = reg?.member_documents?.find((doc) => doc.document_type?.code === 'COPY_VEHICLE');
                        const vehicleRegUrl = vehicleRegDoc?.member_file?.path ?? null;
                        const vehicleRegName = vehicleRegDoc?.member_file?.name ?? null;
                        const vehicleUuid = vehicleRegDoc?.uuid ?? null;
                        const vehicleTypeUuid = vehicleRegDoc?.document_type?.uuid ?? null;
                        const memberRegisMasterUuid = reg?.uuid;

                        return (
                            <React.Fragment key={reg?.uuid ?? index}>
                                <Box
                                    sx={{
                                        backgroundColor: 'white',
                                        padding: '0px 0px 5px 0px',
                                        margin: '0px 0px 16px 0px',
                                        border: '1px solid #dcdcdc',
                                        borderRadius: '10px',
                                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                                    }}
                                >
                                    <Box sx={{ display: 'flex', width: '100%', pb: 0, pl: 2, pr: 2, pt: 2 }}>
                                        <Box sx={{ fontWeight: 'bold', width: '100%', color: 'gray' }}>
                                            <span style={{ marginRight: '8px', color: '#000000ff' }}>ทะเบียนคันที่ {index + 1}: </span>{' '}
                                            {vehicle?.plate_number ?? '-'}
                                        </Box>
                                        <Box
                                            sx={{
                                                fontWeight: 'bold',
                                                width: '100%',
                                                display: 'flex',
                                                justifyContent: 'end',
                                                color:
                                                    statusInfo?.color === 'GREEN'
                                                        ? '#4caf50'
                                                        : statusInfo?.color === 'YELLOW'
                                                          ? '#ff9800'
                                                          : statusInfo?.color === 'RED'
                                                            ? '#f44336'
                                                            : '#9e9e9e'
                                            }}
                                        >
                                            {statusInfo?.label ?? '-'}
                                        </Box>
                                    </Box>
                                    <Box
                                        sx={{
                                            backgroundColor: '#f5f5f5',
                                            padding: '5px 16px 5px 16px',
                                            margin: '5px 10px',
                                            borderRadius: '8px'
                                        }}
                                    >
                                        <Box sx={{ display: 'flex', width: '100%' }}>
                                            <Box sx={{ fontWeight: 'bold', width: '100%' }}>เลขบัตรประชาชน/พาสปอร์ต:</Box>
                                            <Box sx={{ width: '100%' }}>{detail?.card_id ?? '-'}</Box>
                                            <Box sx={{ fontWeight: 'bold', width: '100%' }}>ที่อยู่:</Box>
                                            <Box
                                                sx={{
                                                    width: '100%',
                                                    display: 'flex',
                                                    justifyContent: 'end'
                                                }}
                                            >
                                                {formatAddress(detail?.addresses_home)}
                                            </Box>
                                        </Box>
                                        <Box sx={{ display: 'flex', width: '100%' }}>
                                            <Box sx={{ fontWeight: 'bold', width: '100%' }}>ชื่อ-สกุล (TH):</Box>
                                            <Box sx={{ width: '100%' }}>
                                                {detail?.first_name_th || detail?.last_name_th
                                                    ? `${detail?.first_name_th ?? ''} ${detail?.last_name_th ?? ''}`.trim()
                                                    : '-'}
                                            </Box>
                                            <Box sx={{ fontWeight: 'bold', width: '100%' }}>ที่อยู่ที่ทำงาน:</Box>
                                            <Box
                                                sx={{
                                                    width: '100%',
                                                    display: 'flex',
                                                    justifyContent: 'end'
                                                }}
                                            >
                                                {detail?.addresses_work ? formatAddress(detail.addresses_work) : '-'}
                                            </Box>
                                        </Box>
                                        <Box sx={{ display: 'flex', width: '100%' }}>
                                            <Box sx={{ fontWeight: 'bold', width: '100%' }}>ชื่อ-สกุล (EN):</Box>
                                            <Box sx={{ width: '100%' }}>
                                                {detail?.first_name_en || detail?.last_name_en
                                                    ? `${detail?.first_name_en ?? ''} ${detail?.last_name_en ?? ''}`.trim()
                                                    : '-'}
                                            </Box>
                                            <Box sx={{ fontWeight: 'bold', width: '100%' }}>เบอร์โทร:</Box>
                                            <Box
                                                sx={{
                                                    width: '100%',
                                                    display: 'flex',
                                                    justifyContent: 'end'
                                                }}
                                            >
                                                {detail?.mobile ?? '-'}
                                            </Box>
                                        </Box>
                                        <Box sx={{ display: 'flex', width: '100%' }}>
                                            <Box sx={{ fontWeight: 'bold', width: '100%' }}>รูปบัตรประชาชน :</Box>
                                            <Box sx={{ width: '100%' }}>
                                                {idCardUrl ? (
                                                    <Box sx={{ width: '100%', display: 'flex', gap: 0.5, alignItems: 'center' }}>
                                                        <Link
                                                            component="button"
                                                            variant="body1"
                                                            onClick={() => handleDocumentPreview(idCardUrl, 'รูปบัตรประชาชน')}
                                                            sx={{
                                                                cursor: 'pointer',
                                                                textDecoration: 'underline',
                                                                color: '#1976d2',
                                                                textAlign: 'left',
                                                                maxWidth: '180px',
                                                                whiteSpace: 'nowrap',
                                                                overflow: 'hidden',
                                                                textOverflow: 'ellipsis',
                                                                display: 'block'
                                                            }}
                                                        >
                                                            {idCardName}
                                                        </Link>
                                                        <IconButton
                                                            size="small"
                                                            onClick={() =>
                                                                handleOpenEditFile(idCardTypeUuid, idCardUuid, 'แก้ไขรูปบัตรประชาชน')
                                                            }
                                                            sx={{
                                                                ml: 0.5,
                                                                border: '1px solid #1976d2',
                                                                borderRadius: '6px',
                                                                padding: '2px',
                                                                backgroundColor: '#f0f7ff',
                                                                '&:hover': {
                                                                    backgroundColor: '#e3f2fd',
                                                                    borderColor: '#115293'
                                                                }
                                                            }}
                                                        >
                                                            <DriveFileRenameOutlineIcon sx={{ fontSize: '1.1rem', color: '#1976d2' }} />
                                                        </IconButton>
                                                    </Box>
                                                ) : (
                                                    '-'
                                                )}
                                            </Box>
                                            <Box sx={{ fontWeight: 'bold', width: '100%' }}>รูปทะเบียนรถ :</Box>
                                            <Box
                                                sx={{
                                                    width: '100%',
                                                    display: 'flex',
                                                    justifyContent: 'end'
                                                }}
                                            >
                                                {vehicleRegUrl ? (
                                                    <Box
                                                        sx={{
                                                            width: '100%',
                                                            display: 'flex',
                                                            gap: 0.5,
                                                            justifyContent: 'end',
                                                            alignItems: 'center'
                                                        }}
                                                    >
                                                        <Link
                                                            component="button"
                                                            variant="body1"
                                                            onClick={() => handleDocumentPreview(vehicleRegUrl, 'รูปทะเบียนรถ')}
                                                            sx={{
                                                                cursor: 'pointer',
                                                                textDecoration: 'underline',
                                                                color: '#1976d2',
                                                                textAlign: 'right',
                                                                maxWidth: '180px',
                                                                whiteSpace: 'nowrap',
                                                                overflow: 'hidden',
                                                                textOverflow: 'ellipsis',
                                                                display: 'block'
                                                            }}
                                                        >
                                                            {vehicleRegName}
                                                        </Link>
                                                        <IconButton
                                                            size="small"
                                                            onClick={() =>
                                                                handleOpenEditFile(vehicleTypeUuid, vehicleUuid, 'แก้ไขรูปทะเบียนรถ')
                                                            }
                                                            sx={{
                                                                ml: 0.5,
                                                                border: '1px solid #1976d2',
                                                                borderRadius: '6px',
                                                                padding: '2px',
                                                                backgroundColor: '#f0f7ff',
                                                                '&:hover': {
                                                                    backgroundColor: '#e3f2fd',
                                                                    borderColor: '#115293'
                                                                }
                                                            }}
                                                        >
                                                            <DriveFileRenameOutlineIcon sx={{ fontSize: '1.1rem', color: '#1976d2' }} />
                                                        </IconButton>
                                                    </Box>
                                                ) : (
                                                    '-'
                                                )}
                                            </Box>
                                        </Box>
                                    </Box>
                                    <Box sx={{ pr: 2, pt: 1, pb: 1, display: 'flex', alignItems: 'center', justifyContent: 'end', gap: 1 }}>
                                        <Button
                                            variant="contained"
                                            size="small"
                                            onClick={() => {
                                                setChangeLicense({
                                                    plateNumber: vehicle?.plate_number ?? '',
                                                    plateProvince: vehicle?.plate_province ?? '',
                                                    carBrand: vehicle?.car_brand ?? vehicle?.brand ?? '',
                                                    carColor: vehicle?.car_color ?? '',
                                                    vehicleUuid: vehicle?.uuid ?? null,
                                                    vehicleTypeUuid: vehicle?.vehicle_type?.uuid ?? null
                                                });
                                                setOpenChangeDialog(true);
                                            }}
                                            sx={{
                                                backgroundColor: 'rgb(255, 255, 255)',
                                                '&:hover': { backgroundColor: '#ffffff' },
                                                color: 'black'
                                            }}
                                        >
                                            แก้ไขป้ายทะเบียน
                                        </Button>
                                        <Button
                                            variant="contained"
                                            size="small"
                                            onClick={() => {
                                                setSelectedLicenseUuid({
                                                    plateNumber: vehicle?.plate_number,
                                                    fistName: detail?.first_name_th,
                                                    LastName: detail?.last_name_th,
                                                    uuid: memberRegisMasterUuid
                                                });
                                                setOpenCancelDialog(true);
                                            }}
                                            disabled={regStatus === 'DEACTIVATED'}
                                            sx={{
                                                backgroundColor: '#b91313ff',
                                                '&:hover': { backgroundColor: '#b71c1c' }
                                            }}
                                        >
                                            ยกเลิกป้ายทะเบียน
                                        </Button>
                                    </Box>
                                </Box>
                            </React.Fragment>
                        );
                    })}
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    <Box
                        sx={{
                            backgroundColor: '#ffffff',
                            padding: '10px 10px 10px 10px',
                            margin: '0px 0px 16px 0px',
                            borderRadius: '10px'
                        }}
                    >
                        <Box
                            sx={{
                                fontWeight: 'bold',
                                width: '100%',
                                color: 'gray',
                                pb: 1
                            }}
                        >
                            การต่ออายุสมาชิกรายเดือน
                        </Box>

                        <Box
                            sx={{
                                display: 'flex',
                                gap: 1,
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                justifyContent: 'space-between'
                            }}
                        >
                            <Box
                                sx={{
                                    display: 'flex',
                                    gap: 1,
                                    flexWrap: 'wrap',
                                    alignItems: 'center',
                                    justifyContent: 'space-between'
                                }}
                            >
                                <Box
                                    sx={{
                                        display: 'flex',
                                        gap: 1,
                                        flexWrap: 'wrap',
                                        alignItems: 'center'
                                    }}
                                >
                                    {(original?.membership_renewals ?? [])
                                        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
                                        .slice(0, 3)
                                        .map((renewal, idx, arr) => {
                                            const start = renewal?.start_datetime;
                                            // const start = '2025-01-31T05:06:48.974206+07:00';
                                            const months = renewal?.duration_month ?? 0;
                                            // const months = 3;
                                            const isPaid = renewal?.item?.is_paid_flag;

                                            if (!start || !months || !isPaid) return null;

                                            const expiryFromStart = (startDatetime, durationMonth) => {
                                                const startDate = new Date(startDatetime);
                                                const originalDay = startDate.getDate();

                                                const candidate = new Date(startDate);
                                                candidate.setMonth(candidate.getMonth() + durationMonth);

                                                if (candidate.getDate() !== originalDay) {
                                                    candidate.setDate(0);
                                                }

                                                const isClipped = originalDay > candidate.getDate();
                                                if (!isClipped) {
                                                    candidate.setDate(candidate.getDate() - 1);
                                                }

                                                candidate.setHours(23, 59, 59, 999);
                                                return candidate;
                                            };

                                            const expiry = expiryFromStart(start, months);

                                            const formatDate = (date) =>
                                                date.toLocaleDateString('th-TH', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                });

                                            const startText = formatDate(new Date(start));
                                            const expiryText = formatDate(expiry);

                                            return (
                                                <React.Fragment key={renewal.uuid ?? idx}>
                                                    <Box
                                                        sx={{
                                                            background: '#f0f2f5',
                                                            padding: '6px 12px',
                                                            borderRadius: '20px',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            fontSize: '0.85rem'
                                                        }}
                                                    >
                                                        📅 {`${startText} - ${expiryText}`}
                                                    </Box>

                                                    {idx < arr.length - 1 && (
                                                        <Box sx={{ display: 'flex', alignSelf: 'center' }}>
                                                            <ArrowBackIcon sx={{ color: '#bbbcbdff', fontSize: '1.2rem' }} />
                                                        </Box>
                                                    )}
                                                </React.Fragment>
                                            );
                                        })}
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                    <Box sx={{ pr: 2, display: 'flex', alignItems: 'center', justifyContent: 'end', gap: '5px' }}>
                        <Button
                            variant="contained"
                            size="small"
                            onClick={() => handleSelectDate(original?.uuid)}
                            sx={{
                                backgroundColor: '#3551a3e0',
                                '&:hover': {
                                    backgroundColor: '#3550a3a2'
                                }
                            }}
                        >
                            แก้ไขวันเริ่มจอด
                        </Button>
                        <Button
                            variant="contained"
                            size="small"
                            onClick={() => handleOpenRenew()}
                            disabled={renewalStatus?.label === 'พร้อมใช้งาน'}
                            sx={{
                                backgroundColor: '#0e215a',
                                '&:hover': { backgroundColor: '#0e215aee' },
                                '&.Mui-disabled': {
                                    backgroundColor: '#f5f5f5',
                                    color: '#9e9e9e',
                                    borderColor: '#e0e0e0'
                                }
                            }}
                        >
                            อนุมัติต่ออายุ
                        </Button>
                        {/* <Button
                            variant="contained"
                            size="small"
                            onClick={() => handleOpenRenew()}
                            sx={{
                                backgroundColor: '#0e215a',
                                '&:hover': { backgroundColor: '#0e215aee' },
                                '&.Mui-disabled': {
                                    backgroundColor: '#f5f5f5',
                                    color: '#9e9e9e',
                                    borderColor: '#e0e0e0'
                                }
                            }}
                        >
                            ยกเลิกสมาชิก
                        </Button> */}
                    </Box>
                </Box>
            </Box>
            <ChangeLicensePlateDialog
                open={openChangeDialog}
                onClose={() => setOpenChangeDialog(false)}
                data={chnageLicense}
                onConfirm={ChangeLicensePlate}
                provinceOptions={provinceOptions}
                brandOptions={brandOptions}
            />

            <CancelLicenseDialog
                open={openCancelDialog}
                onClose={() => setOpenCancelDialog(false)}
                data={selectedLicenseUuid}
                onConfirm={CanceLicensePlate}
            />

            <EditStartParkingDialog
                open={editParking}
                onClose={() => setEditParking(false)}
                onConfirm={EditStartParking}
                selectedDate={selectDate}
                onDateChange={setSelectDate}
                minDate={parkingMinDate}
                maxDate={parkingMaxDate}
            />

            <RenewMemberDialog open={openRenewDialog} onClose={() => setOpenRenewDialog(false)} record={original} refresh={refresh} />

            <EditFileDocumentDialog
                open={openEditFileModal}
                onClose={() => setOpenEditFileModal(false)}
                data={editFileData}
                onConfirm={() => {
                    setOpenEditFileModal(false);
                    refresh?.();
                }}
            />
            <DocumentViewer
                open={openDocument}
                onClose={() => setOpenDocument(false)}
                documentUrl={documentSrc}
                documentTitle={documentTitle}
            />
            <Snackbar
                open={alertState.open}
                autoHideDuration={3000}
                onClose={handleCloseAlert}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert onClose={handleCloseAlert} severity={alertState.severity} sx={{ width: '100%' }} variant="filled">
                    {alertState.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}

MonthlyMemberList.propTypes = {
    refresh: PropTypes.func.isRequired,
    record: PropTypes.object.isRequired
};

export default observer(MonthlyMemberList);
