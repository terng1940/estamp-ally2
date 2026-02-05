import React, { useState } from 'react';
import { useStores } from 'contexts/StoreContext';
import { observer } from 'mobx-react-lite';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import { getParkCode } from 'utils/crypto';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import SimpleReceiptPrint from 'views/components/receipt/Receipt';

import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
dayjs.extend(duration);

function GetRecipt(props) {
    const { record } = props;
    const original = record?.original ?? {};
    const { landlordInfoApiStore } = useStores();
    const [openReceipt, setOpenReceipt] = useState(false);
    const [receiptData, setReceiptData] = useState(null);
    const closeReceipts = () => {
        setOpenReceipt(false);
    };

    const handleReceipt = async () => {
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

            const snapshot = original?.transaction_snapshot;
            const source = snapshot ? snapshot : original;

            const formattedReceiptData = {
                reference_no: original.transaction_ref || '-',
                tax_id: responseReceipt.tax_id || '-',
                organization: responseReceipt.register_name || '-',
                address_th: responseReceipt.address_th || '-',
                branch: responseReceipt.branch || '-',

                location: original.parking_master?.park_name_th || '-',
                payment_method: original.payment_master?.name_th || '-',

                date_in: formatDate(original.parking?.parking_datetime_in),
                date_out: formatDate(original.parking?.parking_datetime_out),
                license_plate: original.parking?.license_plate || '-',

                amount_exc_vat: source.amount_exc_vat || 0,
                amount_vat: source.amount_vat || 0,
                amount_include_vat: source.amount_total || 0,
                fine: source.fine || 0,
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

    return (
        <Box
            sx={{
                display: 'flex',
                width: '100%',
                padding: '0px',
                justifyContent: 'flex-end',
                marginBottom: 1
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
                onClick={() => handleReceipt()}
            >
                ออกใบเสร็จ
            </Button>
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
        </Box>
    );
}

export default observer(GetRecipt);
