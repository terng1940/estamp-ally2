// components/QrPaymentDialog.jsx
import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import QRCode from 'react-qr-code';
import thaiQr from '../../../assets/images/thai-qr-payment.svg';
import promptPay from '../../../assets/images/prompt-pay.png';

const QrPaymentDialog = ({ open, onClose, amount, qrCode, orderRef }) => {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth={false}
            PaperProps={{
                sx: {
                    p: 0,
                    width: '400px',
                    maxWidth: '90vw'
                }
            }}
        >
            <DialogTitle sx={{ backgroundColor: '#0e215a', textAlign: 'center', py: 2 }}>
                <Box
                    component="img"
                    src={thaiQr}
                    sx={{
                        height: 40,
                        width: 'auto',
                        display: 'block',
                        margin: '0 auto'
                    }}
                />
            </DialogTitle>

            <DialogContent sx={{ mt: 2, p: 0 }}>
                <Box sx={{ textAlign: 'center', py: 0 }}>
                    <Box
                        component="img"
                        src={promptPay}
                        sx={{
                            height: 40,
                            width: 'auto',
                            display: 'block',
                            margin: '0 auto',
                            mb: 1
                        }}
                    />

                    {qrCode ? (
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            {/* ✅ ใช้ QRCode จาก react-qr-code */}
                            <Box
                                sx={{
                                    p: 2,
                                    backgroundColor: 'white',
                                    borderRadius: 2,
                                    border: '1px solid #ddd',
                                    my: 1
                                }}
                            >
                                <QRCode
                                    value={qrCode} // ✅ ใช้ QR string โดยตรง
                                    size={250} // ขนาด QR code
                                    style={{
                                        height: 'auto',
                                        maxWidth: '100%',
                                        width: '100%'
                                    }}
                                />
                            </Box>

                            {orderRef && (
                                <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                                    อ้างอิง: {orderRef}
                                </Typography>
                            )}

                            <Box
                                sx={{
                                    backgroundColor: '#0e215a',
                                    color: 'white',
                                    width: '100%',
                                    py: 2,
                                    mt: 3
                                }}
                            >
                                <Typography variant="body2" sx={{ mb: 1, color: 'white' }}>
                                    สแกน QR Code เพื่อชำระเงิน
                                </Typography>
                                <Typography variant="h4" fontWeight="regular" sx={{ color: 'white' }}>
                                    ยอดชำระ {amount?.toLocaleString()} บาท
                                </Typography>
                            </Box>
                        </Box>
                    ) : (
                        <Typography color="error" sx={{ my: 3 }}>
                            ไม่สามารถสร้าง QR Code ได้
                        </Typography>
                    )}
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default QrPaymentDialog;
