import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

const CashPaymentDialog = ({
    open,
    onClose,
    memberName,
    amount,
    loading,
    onConfirmPayment
}) => {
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
            <DialogTitle sx={{ backgroundColor: '#0e215a', color: 'white' }}>
                💰 ชำระเงินสด
            </DialogTitle>
            
            <DialogContent sx={{ mt: 4, p: 0 }}>
                <Box sx={{ textAlign: 'center', py: 2 }}>
                    <Typography variant="h6" gutterBottom>
                        {memberName}
                    </Typography>
                    <Typography variant="h4" color="primary" fontWeight="bold" gutterBottom>
                        {amount?.toLocaleString()} บาท
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        ยืนยันการชำระเงินด้วยเงินสด
                    </Typography>
                </Box>
            </DialogContent>
            
            <DialogActions sx={{ p: 3, gap: 0 }}>
                <Button
                    onClick={onClose}
                    variant="outlined"
                    disabled={loading}
                >
                    ยกเลิก
                </Button>
                <Button
                    onClick={onConfirmPayment}
                    variant="contained"
                    disabled={loading}
                    sx={{ 
                        minWidth: 100, 
                        backgroundColor: '#0e215a',
                        '&:hover': {
                            backgroundColor: '#1a2f7a'
                        }
                    }}
                >
                    {loading ? 'กำลังดำเนินการ...' : 'ยืนยันชำระเงิน'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default CashPaymentDialog;