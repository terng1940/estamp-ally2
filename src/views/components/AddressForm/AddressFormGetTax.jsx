import React, { useState, useRef } from 'react';
import { useStores } from 'contexts/StoreContext';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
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
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import PropTypes from 'prop-types';
import ZoomIn from '@mui/icons-material/ZoomIn';
import ZoomOut from '@mui/icons-material/ZoomOut';
import Restore from '@mui/icons-material/Restore';
import PrintIcon from '@mui/icons-material/Print';
import { InvoiceCreateDto } from 'dto/issue-receipt/InvoiceCreateDto';
import { InvoiceRequestDto } from 'dto/issue-receipt/InvoiceRequestDto';

const AddressFormGetTax = ({ row, addressData, onUpdateAddress, validateAddressForm, provinceOptions, loadingProvinces }) => {
    const { addressForm, selectedProvince, selectedDistrict, selectedSubDistrict, zipCode, errors = {} } = addressData;
    const districtOptions = selectedProvince ? selectedProvince.districts : [];
    const subDistrictOptions = selectedDistrict ? selectedDistrict.subDistricts : [];
    const { getInvoiceApiStore, invoiceRequestApiStore, createInvoiceApiStore } = useStores();
    const [openTaxInvoice, setOpenTaxInvoice] = useState(false);
    const [invoiceHtml, setInvoiceHtml] = useState('');
    const [loadingInvoice, setLoadingInvoice] = useState(false);
    const taxIframeRef = useRef(null);
    const [zoom, setZoom] = useState(1);

    const invoiceRuns =
        row.invoice_runnings?.map((items) => {
            const year = items?.year?.slice(-2);
            const branch = items?.branch_no?.slice(-2);
            const running = items?.running_no;
            const type = items?.item_master?.name_th;

            return {
                uuid: items.uuid,
                itemMasterUuid: items.item_master.uuid,
                label: `เลขที่/NO.${year}/${branch}/${running} ${type}`
            };
        }) || [];

    const closeTaxInvoice = () => {
        setOpenTaxInvoice(false);
    };

    const handleTaxInvoice = async (item) => {
        if (loadingInvoice) return;
        setLoadingInvoice(true);

        const rowUuid = item.uuid;
        const { isValid, errors } = validateAddressForm(rowUuid);

        if (!isValid) {
            onUpdateAddress(rowUuid, { errors });
            alert('กรุณากรอกข้อมูลที่อยู่ให้ครบถ้วน');
            setLoadingInvoice(false);
            return;
        }

        if (!item.order?.uuid || !item.uuid) {
            alert('ข้อมูลคำสั่งซื้อไม่ครบถ้วน');
            setLoadingInvoice(false);
            return;
        }

        const rowData = addressData;
        const { addressForm, selectedProvince, selectedDistrict, selectedSubDistrict, zipCode } = rowData;

        const safeValue = (value) => {
            const trimmed = value?.trim();
            return trimmed ? trimmed : null;
        };
        const firstName = safeValue(addressForm.nameTH) || item?.order?.customer?.first_name;
        const lastName = safeValue(addressForm.surnameTH) || item?.order?.customer?.last_name;
        const customerName = [firstName, lastName].filter(Boolean).join(' ');
        const customerTaxId = safeValue(addressForm.taxId) || item?.order?.customer?.card_id;
        const cutomerEmail = safeValue(addressForm.email) || item?.order?.customer?.email;
        const itemMasterUuid = addressData.addressForm.invoiceRunning;
        try {
            const requestData = {
                order_uuid: item.order.uuid,
                transaction_uuid: item.uuid,
                item_master_uuid: itemMasterUuid,
                customer_name: customerName,
                customer_tax_id: customerTaxId,
                customer_address: {
                    address_no: addressForm.address_no || null,
                    village: addressForm.village || null,
                    village_no: addressForm.villageNo || null,
                    alley: addressForm.alley || null,
                    street: addressForm.street || null,
                    sub_district: selectedSubDistrict?.label || null,
                    district: selectedDistrict?.label || null,
                    province: selectedProvince?.label || null,
                    zip_code: zipCode || null
                },
                delivery_method: 'EMAIL',
                delivery_destination: cutomerEmail,
                entity_type: addressForm.customerTypeCode
            };

            const createData = {
                order_uuid: item.order.uuid,
                item_master_uuid: itemMasterUuid,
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

            const responseCreate = resultCreate.response?.data;

            if (responseCreate && responseCreate.uuid) {
                const invoiceUuid = responseCreate.uuid;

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
                console.error('❌ No UUID found in response:', responseCreate);
            }
        } catch (error) {
            console.error('Unexpected error:', error);
        } finally {
            setLoadingInvoice(false);
        }
    };

    const printTaxInvoice = async () => {
        const iframe = taxIframeRef.current;
        if (iframe?.contentWindow) {
            iframe.contentWindow.focus();
            iframe.contentWindow.print();
        } else {
            alert('ไม่พบใบกำกับภาษีสำหรับพิมพ์');
        }
    };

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
        const newZipCode = newValue?.zipCodes?.[0]?.zip_code || '';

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
        <Card sx={{ flex: 1, borderRadius: '10px', pt: 2, pl: 2 }}>
            <Grid container spacing={1}>
                <Grid item xs={12} md={12}>
                    <Box
                        sx={{
                            display: 'flex',
                            gap: 1,
                            pl: 2.6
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
                                            padding: '0px 15px 0px 0px',
                                            borderRadius: '10px',
                                            border: '1px solid #e0e4eb'
                                        }}
                                    >
                                        <FormControlLabel
                                            value={item.itemMasterUuid}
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
                            value={addressForm.address_no || ''}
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
                            value={addressForm.village || ''}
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
                            value={addressForm.villageNo || ''}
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
                            value={addressForm.alley || ''}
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
                            value={addressForm.street || ''}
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

                        <Autocomplete
                            options={selectedSubDistrict?.zipCodes || []}
                            getOptionLabel={(option) => option.zip_code || ''}
                            value={(selectedSubDistrict?.zipCodes || []).find((z) => z.zip_code === zipCode) || null}
                            onChange={(_, newValue) => {
                                const newZip = newValue?.zip_code || '';

                                onUpdateAddress(row.uuid, {
                                    zipCode: newZip,
                                    addressForm: {
                                        ...addressForm,
                                        zip_code: newZip
                                    },
                                    errors: {
                                        ...errors,
                                        zipCode: ''
                                    }
                                });
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    placeholder="เลือกหรือค้นหารหัสไปรษณีย์..."
                                    error={!!errors.zipCode}
                                    helperText={errors.zipCode}
                                />
                            )}
                            disabled={!selectedSubDistrict}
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
                </Grid>
                <Box
                    sx={{
                        display: 'flex',
                        width: '100%',
                        padding: '0px',
                        justifyContent: 'flex-end'
                    }}
                >
                    {addressData.addressForm.invoiceRunning ? (
                        <Button
                            variant="contained"
                            size="small"
                            onClick={() => handleTaxInvoice(row)}
                            disabled={loadingInvoice}
                            sx={{
                                mr: 1,
                                backgroundColor: '#0e215a',
                                '&:hover': {
                                    backgroundColor: '#1a2f7a'
                                }
                            }}
                        >
                            {loadingInvoice ? 'กำลังออกใบกำกับภาษี...' : 'ออกใบกำกับภาษี'}
                        </Button>
                    ) : null}
                </Box>
            </CardContent>

            <Dialog open={openTaxInvoice} onClose={closeTaxInvoice} maxWidth="lg" fullWidth PaperProps={{ sx: { padding: 1.5 } }}>
                <DialogTitle sx={{ fontSize: '1.5rem', fontWeight: 'bold' }}>ใบกำกับภาษี</DialogTitle>

                <DialogContent
                    sx={{
                        p: 0,
                        height: '100vh',
                        weight: '100%',
                        overflow: 'hidden'
                    }}
                >
                    {invoiceHtml ? (
                        <div
                            style={{
                                width: `${100 / zoom}%`,
                                height: `${100 / zoom}%`,
                                transform: `scale(${zoom})`,
                                transformOrigin: 'top left',
                                overflow: 'hidden'
                            }}
                        >
                            <iframe
                                ref={taxIframeRef}
                                srcDoc={invoiceHtml}
                                style={{ width: '100%', height: '100%', border: 'none' }}
                                title="ใบกำกับภาษี"
                            />
                        </div>
                    ) : (
                        <div style={{ padding: '20px', textAlign: 'center' }}>
                            <div>กำลังโหลดใบกำกับภาษี...</div>
                        </div>
                    )}
                </DialogContent>

                <DialogActions sx={{ justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button variant="contained" startIcon={<ZoomIn />} onClick={() => setZoom(Math.min(zoom + 0.1, 4))}>
                            ซูมเข้า
                        </Button>
                        <Button variant="contained" startIcon={<ZoomOut />} onClick={() => setZoom(Math.max(zoom - 0.1, 0.3))}>
                            ซูมออก
                        </Button>
                        <Button
                            variant="contained"
                            startIcon={<Restore />}
                            sx={{ backgroundColor: '#0e215a', '&:hover': { backgroundColor: '#0e215aee' } }}
                            onClick={() => {
                                setZoom(1);
                                setPan({ x: 0, y: 0 });
                            }}
                        >
                            รีเซ็ต
                        </Button>
                    </Box>
                    <Button
                        variant="contained"
                        startIcon={<PrintIcon />}
                        sx={{
                            backgroundColor: '#34d32fff',
                            '&:hover': { backgroundColor: '#34d32fc0' }
                        }}
                        size="medium"
                        onClick={printTaxInvoice}
                    >
                        พิมพ์ใบกำกับภาษี
                    </Button>
                </DialogActions>
            </Dialog>
        </Card>
    );
};

export { AddressFormGetTax };
AddressFormGetTax.propTypes = {
    row: PropTypes.shape({
        uuid: PropTypes.string.isRequired,
        order: PropTypes.shape({
            uuid: PropTypes.string,
            customer: PropTypes.shape({
                first_name: PropTypes.string,
                last_name: PropTypes.string,
                card_id: PropTypes.string,
                email: PropTypes.string
            })
        }),
        invoice_runnings: PropTypes.arrayOf(
            PropTypes.shape({
                uuid: PropTypes.string.isRequired,
                year: PropTypes.string,
                branch_no: PropTypes.string,
                running_no: PropTypes.string,
                item_master: PropTypes.shape({
                    name_th: PropTypes.string.isRequired
                })
            })
        )
    }).isRequired,

    addressData: PropTypes.shape({
        addressForm: PropTypes.shape({
            customerTypeCode: PropTypes.string.isRequired,
            invoiceRunning: PropTypes.string,
            nameTH: PropTypes.string,
            surnameTH: PropTypes.string,
            taxId: PropTypes.string,
            email: PropTypes.string,
            address_no: PropTypes.string,
            village: PropTypes.string,
            villageNo: PropTypes.string,
            alley: PropTypes.string,
            street: PropTypes.string,
            province: PropTypes.string,
            district: PropTypes.string,
            sub_district: PropTypes.string,
            zip_code: PropTypes.string
        }).isRequired,

        selectedProvince: PropTypes.object,
        selectedDistrict: PropTypes.object,
        selectedSubDistrict: PropTypes.shape({
            label: PropTypes.string,
            value: PropTypes.string,
            zipCodes: PropTypes.arrayOf(
                PropTypes.shape({
                    uuid: PropTypes.string,
                    zip_code: PropTypes.string
                })
            )
        }),
        zipCode: PropTypes.string,
        errors: PropTypes.object
    }).isRequired,

    onUpdateAddress: PropTypes.func.isRequired,
    validateAddressForm: PropTypes.func.isRequired,

    provinceOptions: PropTypes.arrayOf(
        PropTypes.shape({
            label: PropTypes.string.isRequired,
            value: PropTypes.string.isRequired,
            districts: PropTypes.arrayOf(
                PropTypes.shape({
                    label: PropTypes.string.isRequired,
                    value: PropTypes.string.isRequired,
                    subDistricts: PropTypes.arrayOf(
                        PropTypes.shape({
                            label: PropTypes.string.isRequired,
                            value: PropTypes.string.isRequired,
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
    ).isRequired,

    loadingProvinces: PropTypes.bool.isRequired
};
