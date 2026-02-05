import React, { useEffect, useState, useMemo, useCallback, useRef } from 'react';
import { useStores } from 'contexts/StoreContext';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Button from '@mui/material/Button';
import ImageDialog from 'views/components/dialog/ImageDialog';
import GradientCircularProgressDialog from 'views/components/dialog/GradientCircularProgressDialog';
import WarningDialog from 'views/components/dialog/WarningDialog';
import { getParkCode } from 'utils/crypto';
import ListEmpty from 'views/components/empty/ListEmpty';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
dayjs.extend(duration);
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ParkPaymentDto } from 'dto/transaction-overview/parkPaymentDto';
import { InvoiceCreateDto } from 'dto/issue-receipt/InvoiceCreateDto';
import { InvoiceRequestDto } from 'dto/issue-receipt/InvoiceRequestDto';

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import StartDateTimePicker from 'views/components/datet-time-picker/startDateTimepicker';
import EndDateTimePicker from 'views/components/datet-time-picker/endDateTimepicker';
import { AddressFormSection } from 'views/components/AddressForm/AddressFormSection';
import { useAddressForms } from 'hooks/useAddressForm';
import LicencePlateFilterForRef from 'views/components/filter/LicencePlateFilterForRef';
import { useDateTimeRange } from 'hooks/useDateTimeRange';
import { observer } from 'mobx-react-lite';
import SimpleReceiptPrint from 'views/components/receipt/Receipt';
import { useReactToPrint } from 'react-to-print';
import { formatCurrency } from 'utils/numberFormat';

const IssueReceipt = () => {
    const {
        parkPaymentReportApiStore,
        parkPaymentReportStateStore,
        provinceAllApiStore,
        getInvoiceApiStore,
        invoiceRequestApiStore,
        invoiceRequestStateStore,
        createInvoiceApiStore,
        createInvoiceStateStore,
        landlordInfoApiStore
    } = useStores();
    const { addressForms, getAddressFormForRow, updateAddressFormForRow, validateAddressForm } = useAddressForms();
    const [allData, setAllData] = useState([]);
    const [documentReviewList, setDocumentReviewList] = useState([]);
    const { isOpenImageDialog, isOpenWarningDialog, titleWarningDialog, contentWarningDialog, srcImageDialog, filterLicencePlate } =
        parkPaymentReportStateStore;
    const { isLoading: isLoadingPendingReview } = parkPaymentReportApiStore;
    const isLoading = isLoadingPendingReview;
    const [refType, setRefType] = useState('ทั้งหมด');
    const options3 = ['ทั้งหมด', 'เงินสด', 'พร้อมเพย์', 'บัตรเครดิต'];
    const [openReceipt, setOpenReceipt] = useState(false);
    const [openTaxInvoice, setOpenTaxInvoice] = useState(false);
    const [provinceOptions, setProvinceOptions] = useState([]);
    const [loadingProvinces, setLoadingProvinces] = useState(false);
    const [invoiceHtml, setInvoiceHtml] = useState('');
    const [searchValue, setSearchValue] = useState('');
    const { startDate, setStartDate, endDate, setEndDate } = useDateTimeRange();
    const [receiptData, setReceiptData] = useState(null);
    const { total, page, limit } = parkPaymentReportStateStore;
    const currentPage = page;
    const itemsPerPage = limit;

    const [filterKey, setFilterKey] = useState('TRANSACTION_REF');
    const [filterValue, setFilterValue] = useState('');

    const receiptIframeRef = useRef(null);

    const totalPages = useMemo(() => {
        return Math.ceil(total / itemsPerPage);
    }, [total, itemsPerPage]);

    const typePayment = {
        ทั้งหมด: 'ALL',
        เงินสด: 'CASH',
        พร้อมเพย์: 'PROMPTPAY',
        บัตรเครดิต: 'CREDIT_CARD'
    };

    const resetPagination = useCallback(() => {
        parkPaymentReportStateStore.updatePage(1);
        parkPaymentReportStateStore.updateOffset(0);
    }, [parkPaymentReportStateStore]);

    const fecthReceiptDaily = useCallback(
        async (page = 1) => {
            const parkCode = getParkCode();
            const startDateTimeStr = startDate ? startDate.format('YYYY-MM-DDTHH:mm:ss') : null;
            const endDateTimeStr = endDate ? endDate.format('YYYY-MM-DDTHH:mm:ss') : null;
            const offset = (page - 1) * itemsPerPage;

            const body = new ParkPaymentDto({
                parkCode,
                paymentTypeCode: typePayment[refType] ?? 'ALL',
                filterKey: filterValue.trim() !== '' ? filterKey : '',
                filterValue: filterValue.trim(),
                offset: offset,
                limit: itemsPerPage,
                startDateTime: startDateTimeStr,
                endDateTime: endDateTimeStr
            });

            const result = await parkPaymentReportApiStore.handleParkPaymentReportApiStore(body);
            if (result.error) return;

            const responseData = result.response?.data ?? {};
            const items = responseData.items ?? [];
            const totalCount = responseData.total ?? 0;

            setAllData(items);
            parkPaymentReportStateStore.updateTotal(totalCount);
            parkPaymentReportStateStore.updatePage(page);
        },
        [startDate, endDate, refType, filterKey, filterValue, itemsPerPage, parkPaymentReportStateStore, parkPaymentReportApiStore]
    );

    const closeImageDialog = () => parkPaymentReportStateStore.updateIsOpenImageDialog(false);
    const closeWarningDialog = () => parkPaymentReportStateStore.updateIsOpenWarningDialog(false);

    const downloadReceipt = async () => {};

    const downloadTaxInvoice = async () => {};

    const printTaxInvoice = async () => {
        const iframe = receiptIframeRef.current;
        if (iframe?.contentWindow) {
            iframe.contentWindow.focus();
            iframe.contentWindow.print();
        } else {
            alert('ไม่พบใบเสร็จสำหรับพิมพ์');
        }
    };

    const handleTaxInvoice = async (item) => {
        const rowUuid = item.uuid;

        const { isValid, errors } = validateAddressForm(rowUuid);

        if (!isValid) {
            updateAddressFormForRow(rowUuid, { errors });
            alert('กรุณากรอกข้อมูลที่อยู่ให้ครบถ้วน');
            return;
        }

        if (!item.order?.uuid || !item.uuid) {
            alert('ข้อมูลคำสั่งซื้อไม่ครบถ้วน');
            return;
        }

        const rowData = addressForms[rowUuid];
        const { addressForm, selectedProvince, selectedDistrict, selectedSubDistrict, zipCode } = rowData;

        try {
            const requestData = {
                order_uuid: item.order.uuid,
                transaction_uuid: item.uuid,
                customer_name: item.order.customer.first_name,
                customer_tax_id: item.order.customer.card_id,
                customer_address: {
                    address_no: addressForm.address_no || null,
                    village: addressForm.village || null,
                    village_no: addressForm.village_no || null,
                    alley: addressForm.alley || null,
                    street: addressForm.street || null,
                    sub_district: selectedSubDistrict?.label || null,
                    district: selectedDistrict?.label || null,
                    province: selectedProvince?.label || null,
                    zip_code: zipCode || null
                },
                delivery_method: 'EMAIL',
                delivery_destination: item.order.customer.email,
                entity_type: addressForm.customerTypeCode
            };

            const createData = {
                order_uuid: item.order.uuid,
                transaction_uuid: item.uuid
            };

            const InvoiceRequestDTO = new InvoiceRequestDto(requestData);
            const InvoiceCreateDTO = new InvoiceCreateDto(createData);

            const resultRequest = await invoiceRequestApiStore.handleInvoiceRequestService(InvoiceRequestDTO);

            if (resultRequest.error) {
                console.error('Error in invoice request:', resultRequest.error);
                return;
            }

            const resultCreate = await createInvoiceApiStore.handleCreateInvoiceService(InvoiceCreateDTO);

            if (resultCreate.error) {
                console.error('Error creating invoice:', resultCreate.error);
                return;
            }

            const responseCreate = resultCreate.response?.data ?? [];

            if (responseCreate.length > 0 && responseCreate[0].uuid) {
                const invoiceUuid = responseCreate[0].uuid;

                const uuid_invoice = await getInvoiceApiStore.handleGetInvoiceService({
                    invoice_uuid: invoiceUuid
                });

                if (!uuid_invoice.error) {
                    const htmlContent = uuid_invoice.response;

                    if (typeof htmlContent === 'string' && htmlContent.length > 0) {
                        setInvoiceHtml(htmlContent);
                        setOpenTaxInvoice(true);
                    } else {
                        console.error('❌ HTML content is empty or not string');
                    }
                }
            } else {
                console.error('No UUID found in response:', responseCreate);
            }
        } catch (error) {
            console.error('Unexpected error:', error);
        }
    };

    const closeReceipts = () => {
        setOpenReceipt(false);
    };

    const handleReceipt = async (item) => {
        try {
            const parkCode = getParkCode();
            const params = {
                park_code: parkCode
            };

            const receiptData = await landlordInfoApiStore.handleLandlordInfoService(params);

            if (receiptData.error) {
                console.error('Error in invoice request:', receiptData.error);
                alert('ไม่สามารถดึงข้อมูลใบเสร็จได้');
                return;
            }

            const responseReceipt = receiptData.response?.data ?? {};
            const formatDate = (date) => (date ? dayjs(date).format('YYYY-MM-DD HH:mm:ss') : '-');

            const snapshot = item?.transaction_snapshot;
            const source = snapshot ? snapshot : item;

            const formattedReceiptData = {
                reference_no: item.transaction_ref || '-',
                tax_id: responseReceipt.tax_id || '-',
                organization: responseReceipt.register_name || '-',
                address_th: responseReceipt.address_th || '-',
                branch: responseReceipt.branch || '-',

                location: item.parking_master?.park_name_th || '-',
                payment_method: item.payment_master?.name_th || '-',

                date_in: formatDate(item.parking?.parking_datetime_in),
                date_out: formatDate(item.parking?.parking_datetime_out),
                license_plate: item.parking?.license_plate || '-',

                amount_exc_vat: source.amount_exc_vat || 0,
                amount_vat: source.amount_vat || 0,
                amount_include_vat: source.amount_total || 0,
                amount_paid: source.amount_paid || 0,
                discount: source.amount_discount || 0,
                amount_paid_total: source.amount_paid_total || 0
            };

            setReceiptData(formattedReceiptData);
            setOpenReceipt(true);
        } catch (error) {
            console.error('Error in handleReceipt:', error);
            alert('เกิดข้อผิดพลาดในการดึงข้อมูลใบเสร็จ');
        }
    };

    const closeTaxInvoice = () => {
        setOpenTaxInvoice(false);
    };

    const handleRefTypeChange = useCallback(
        (e, newValue) => {
            setRefType(newValue);
            resetPagination();
        },
        [resetPagination]
    );

    const handleSetPage = useCallback(
        (event, value) => {
            parkPaymentReportStateStore.updatePage(value);
            fecthReceiptDaily(value);
        },
        [fecthReceiptDaily, parkPaymentReportStateStore]
    );

    const handleSearch = useCallback(
        (value, field = filterKey) => {
            setFilterValue(value);
            setFilterKey(field);
            resetPagination();

            if (value.trim() !== '' || field !== filterKey) {
                fecthReceiptDaily(1);
            }
        },
        [filterKey, resetPagination, fecthReceiptDaily]
    );

    const handleFieldChange = useCallback(
        (newField) => {
            setFilterKey(newField);
            if (filterValue.trim() !== '') {
                resetPagination();
                fecthReceiptDaily(1);
            }
        },
        [filterValue, resetPagination, fecthReceiptDaily]
    );

    const handleStartDateChange = useCallback(
        (newValue) => {
            setStartDate(newValue);
        },
        [setStartDate]
    );

    const handleEndDateChange = useCallback(
        (newValue) => {
            setEndDate(newValue);
        },
        [setEndDate]
    );

    useEffect(() => {
        if (!startDate || !endDate) return;
        const timer = setTimeout(() => {
            resetPagination();
            fecthReceiptDaily(1);
        }, 300);

        return () => clearTimeout(timer);
    }, [startDate, endDate, refType, filterKey, filterValue]);

    useEffect(() => {
        setDocumentReviewList(allData);
    }, [allData]);

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                setLoadingProvinces(true);
                const [provinceResult] = await Promise.all([provinceAllApiStore.handleProvinceAllService({ sort_lang: 'th' })]);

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
                                zipCodes: (sub.zip_code || []).map((z) => z.zip_code)
                            }))
                        }))
                    }));
                    setProvinceOptions(provinceOptions);
                }
            } catch (error) {
                setProvinceOptions([]);
            } finally {
                setLoadingProvinces(false);
            }
        };
        fetchAllData();
    }, []);

    return (
        <Box height={{ xs: '100%', md: 'calc(100vh - 128px)' }} overflow="hidden">
            <Grid sx={{ height: '100%' }}>
                <Box display="flex" flexDirection="column" height="100%">
                    <Grid container spacing={1} sx={{ mb: 0, mt: 0, alignItems: 'center', gap: { xs: '5px', md: '0px' } }}>
                        <Grid item xs={12} md={4} lg={2} sx={{ p: 0 }}>
                            <StartDateTimePicker
                                value={startDate}
                                onChange={handleStartDateChange}
                                pairedValue={endDate}
                                maxDateTime={dayjs()}
                            />
                        </Grid>
                        <Grid item xs={12} md={4} lg={2}>
                            <EndDateTimePicker
                                value={endDate}
                                onChange={handleEndDateChange}
                                pairedValue={startDate}
                                maxDateTime={dayjs()}
                            />
                        </Grid>
                        <Grid item xs={12} md={4} lg={2}>
                            <Autocomplete
                                disableClearable
                                options={options3}
                                defaultValue="ทั้งหมด"
                                value={refType}
                                onChange={handleRefTypeChange}
                                renderInput={(params) => <TextField {...params} label="ประเภทชำระ" />}
                                sx={{
                                    '& .MuiOutlinedInput-root': { padding: '5px' },
                                    '& .MuiInputBase-input': { backgroundColor: 'white' },
                                    '& .MuiInputBase-root': { backgroundColor: 'white' }
                                }}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={1} sx={{ mb: 0, mt: 0.5, alignItems: 'center', gap: { xs: '5px', md: '0px' } }}>
                        <Grid item xs={12} md={6} lg={4}>
                            <LicencePlateFilterForRef
                                onSearch={handleSearch}
                                onFieldChange={handleFieldChange}
                                placeholder="ค้นหา..."
                                initialValue={filterValue}
                                searchFields={[
                                    { value: 'TRANSACTION_REF', label: 'เลขอ้างอิง' },
                                    { value: 'LICENSE_PLATE', label: 'ทะเบียนรถ' }
                                ]}
                                defaultField={filterKey}
                            />
                        </Grid>
                    </Grid>

                    <Box py={1} sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                        {documentReviewList.length === 0 && !isLoading ? (
                            <Box
                                sx={{
                                    '& .MuiCardMedia-img': {
                                        width: { xs: '100%', sm: '100%', md: 'auto' },
                                        height: { xs: 'auto', sm: 'auto', md: '100%' }
                                    }
                                }}
                            >
                                <ListEmpty />
                            </Box>
                        ) : (
                            <Paper
                                sx={{
                                    width: '100%',
                                    overflow: 'hidden',
                                    padding: 1,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    height: '100%'
                                }}
                            >
                                <TableContainer sx={{ flex: '1 1 auto', overflow: 'auto', scrollbarGutter: 'stable' }}>
                                    <Table stickyHeader sx={{ tableLayout: 'fixed' }}>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell
                                                    colSpan={1}
                                                    sx={{
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        width: '20%',
                                                        backgroundColor: 'primary.light'
                                                    }}
                                                >
                                                    เลขอ้างอิง
                                                </TableCell>
                                                <TableCell
                                                    colSpan={1}
                                                    sx={{
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        width: '20%',
                                                        backgroundColor: 'primary.light'
                                                    }}
                                                >
                                                    ป้ายทะเบียน
                                                </TableCell>
                                                <TableCell
                                                    colSpan={1}
                                                    sx={{
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        width: '20%',
                                                        backgroundColor: 'primary.light'
                                                    }}
                                                >
                                                    ช่องทางชำระ
                                                </TableCell>
                                                <TableCell
                                                    colSpan={1}
                                                    sx={{
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        width: '20%',
                                                        backgroundColor: 'primary.light'
                                                    }}
                                                >
                                                    เวลาชำระเงิน
                                                </TableCell>
                                                <TableCell
                                                    colSpan={1}
                                                    sx={{
                                                        '&.MuiTableCell-head': { fontWeight: 'bold' },
                                                        width: '20%',
                                                        backgroundColor: 'primary.light'
                                                    }}
                                                >
                                                    ยอดที่ชำระ
                                                </TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {allData.map((row) => (
                                                <TableRow key={row.uuid} sx={{ '& > td': { padding: 0, border: 'none' } }}>
                                                    <TableCell colSpan={6} sx={{ padding: 0, border: 'none' }}>
                                                        <Accordion
                                                            sx={{
                                                                width: '100%',
                                                                boxShadow: 'none',
                                                                margin: 0,
                                                                '&::before': { display: 'none' },
                                                                '&.Mui-expanded': { margin: 0 },
                                                                borderBottom: '1px solid #e0e0e052'
                                                            }}
                                                        >
                                                            <AccordionSummary
                                                                expandIcon={<KeyboardArrowDownIcon />}
                                                                sx={{
                                                                    padding: 0,
                                                                    margin: 0,
                                                                    minHeight: 'auto',
                                                                    '& .css-eqpfi5-MuiAccordionSummary-content.Mui-expanded': {
                                                                        margin: 0
                                                                    },
                                                                    '& .MuiAccordionSummary-content': {
                                                                        margin: 0,
                                                                        padding: 0
                                                                    },
                                                                    '&.Mui-expanded': {
                                                                        minHeight: 'auto',
                                                                        margin: 0
                                                                    }
                                                                }}
                                                            >
                                                                <Box
                                                                    sx={{
                                                                        display: 'flex',
                                                                        width: '100%',
                                                                        alignItems: 'center',
                                                                        padding: 0,
                                                                        margin: 0
                                                                    }}
                                                                >
                                                                    <Box
                                                                        sx={{
                                                                            width: '100%',
                                                                            padding: '20px 8px',
                                                                            overflow: 'hidden',
                                                                            textOverflow: 'ellipsis',
                                                                            whiteSpace: 'nowrap'
                                                                        }}
                                                                    >
                                                                        {row.transaction_ref}
                                                                    </Box>
                                                                    <Box
                                                                        sx={{
                                                                            width: '100%',
                                                                            padding: '20px 8px',
                                                                            overflow: 'hidden',
                                                                            textOverflow: 'ellipsis',
                                                                            whiteSpace: 'nowrap'
                                                                        }}
                                                                    >
                                                                        {row.parking.license_plate}
                                                                    </Box>
                                                                    <Box
                                                                        sx={{
                                                                            width: '100%',
                                                                            padding: '20px 8px',
                                                                            overflow: 'hidden',
                                                                            textOverflow: 'ellipsis',
                                                                            whiteSpace: 'nowrap'
                                                                        }}
                                                                    >
                                                                        {row.payment_master.name_th}
                                                                    </Box>
                                                                    <Box
                                                                        sx={{
                                                                            width: '100%',
                                                                            padding: '20px 5px',
                                                                            overflow: 'hidden',
                                                                            textOverflow: 'ellipsis',
                                                                            whiteSpace: 'nowrap'
                                                                        }}
                                                                    >
                                                                        {dayjs(row.paid_datetime).format('DD/MM/YYYY HH:mm:ss')}
                                                                    </Box>
                                                                    <Box
                                                                        sx={{
                                                                            width: '90%',
                                                                            padding: '0px 0px 0px 10px',
                                                                            overflow: 'hidden',
                                                                            textOverflow: 'ellipsis',
                                                                            whiteSpace: 'nowrap'
                                                                        }}
                                                                    >
                                                                        {`${formatCurrency(row.amount_paid)}`}
                                                                    </Box>
                                                                </Box>
                                                            </AccordionSummary>
                                                            <AccordionDetails
                                                                sx={{
                                                                    padding: '0px 0px',
                                                                    margin: '0px 0px',
                                                                    borderRadius: '8px'
                                                                }}
                                                            >
                                                                <Box
                                                                    sx={{
                                                                        display: 'flex',
                                                                        gap: '15px',
                                                                        flexDirection: { xs: 'column', sm: 'row' },
                                                                        padding: '0px 10px'
                                                                    }}
                                                                >
                                                                    {/* <Button
                                                                        variant="contained"
                                                                        size="small"
                                                                        sx={{
                                                                            mr: 1,
                                                                            backgroundColor: '#0e215a',
                                                                            '&:hover': {
                                                                                backgroundColor: '#1a2f7a'
                                                                            }
                                                                        }}
                                                                        onClick={() => handleReceipt(row)}
                                                                    >
                                                                        ออกใบเสร็จ
                                                                    </Button> */}
                                                                </Box>
                                                                <Box
                                                                    sx={{
                                                                        display: 'flex',
                                                                        gap: '15px',
                                                                        flexDirection: { xs: 'column', sm: 'row' },
                                                                        mb: 0
                                                                    }}
                                                                >
                                                                    {/* <AddressFormSection
                                                                        row={row}
                                                                        addressData={getAddressFormForRow(row.uuid)}
                                                                        onUpdateAddress={updateAddressFormForRow}
                                                                        provinceOptions={provinceOptions}
                                                                        loadingProvinces={loadingProvinces}
                                                                    /> */}
                                                                </Box>
                                                                <Box
                                                                    sx={{
                                                                        display: 'flex',
                                                                        width: '100%',
                                                                        padding: '0px',
                                                                        justifyContent: 'flex-end',
                                                                        marginBottom: 2
                                                                    }}
                                                                >
                                                                    <Button
                                                                        variant="contained"
                                                                        size="small"
                                                                        sx={{
                                                                            mr: 1,
                                                                            backgroundColor: '#0e215a',
                                                                            '&:hover': {
                                                                                backgroundColor: '#1a2f7a'
                                                                            }
                                                                        }}
                                                                        onClick={() => handleReceipt(row)}
                                                                    >
                                                                        ออกใบเสร็จ
                                                                    </Button>
                                                                    {/* <Button
                                                                        variant="contained"
                                                                        size="small"
                                                                        onClick={() => handleTaxInvoice(row)}
                                                                    >
                                                                        ออกใบกำกับภาษี
                                                                    </Button> */}
                                                                </Box>
                                                            </AccordionDetails>
                                                        </Accordion>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </Paper>
                        )}
                    </Box>
                    {total > 0 && (
                        <Box display="flex" justifyContent="center" alignItems="center" sx={{ mt: 2 }}>
                            <Pagination
                                count={totalPages}
                                page={currentPage}
                                onChange={handleSetPage}
                                color="primary"
                                sx={{
                                    '& .MuiPaginationItem-root.Mui-selected': { backgroundColor: '#0e215a' }
                                }}
                            />
                        </Box>
                    )}
                </Box>
            </Grid>
            <ImageDialog isOpen={isOpenImageDialog} url={srcImageDialog} onClose={closeImageDialog} />
            <GradientCircularProgressDialog isLoading={isLoading} />
            <WarningDialog
                isOpen={isOpenWarningDialog}
                title={titleWarningDialog}
                content={contentWarningDialog}
                onClose={closeWarningDialog}
            />

            <Dialog
                open={openReceipt}
                onClose={closeReceipts}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: { padding: 1.5 }
                }}
            >
                <DialogTitle sx={{ fontSize: '1.5rem', fontWeight: 'bold' }}>ใบเสร็จรับเงิน</DialogTitle>

                <DialogContent>{receiptData && <SimpleReceiptPrint receiptData={receiptData} onClose={closeReceipts} />}</DialogContent>
            </Dialog>

            <Dialog open={openTaxInvoice} onClose={closeTaxInvoice} maxWidth="lg" fullWidth PaperProps={{ sx: { padding: 1.5 } }}>
                <DialogTitle sx={{ fontSize: '1.5rem', fontWeight: 'bold' }}>ใบกำกับภาษี</DialogTitle>

                <DialogContent
                    sx={{
                        p: 0,
                        height: '100vh',
                        overflow: 'hidden'
                    }}
                >
                    {invoiceHtml ? (
                        <div style={{ height: '100%' }}>
                            <iframe
                                ref={receiptIframeRef}
                                srcDoc={invoiceHtml}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    border: 'none',
                                    overflow: 'hidden'
                                }}
                                title="ใบเสร็จรับเงิน"
                            />
                        </div>
                    ) : (
                        <div style={{ padding: '20px', textAlign: 'center' }}>
                            <div>กำลังโหลดใบเสร็จ...</div>
                        </div>
                    )}
                </DialogContent>

                <DialogActions>
                    <Button variant="contained" size="medium" onClick={printTaxInvoice}>
                        <span>🖨️</span> พิมพ์
                    </Button>
                    {/* <Button
                        variant="contained"
                        size="medium"
                        onClick={downloadTaxInvoice}
                        sx={{
                            backgroundColor: '#d32f2f',
                            '&:hover': { backgroundColor: '#b71c1c' }
                        }}
                    >
                        ดาวน์โหลด
                    </Button> */}
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default observer(IssueReceipt);
