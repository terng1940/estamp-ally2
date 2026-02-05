import React from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

function CancelLicenseDialog({ open, onClose, data, onConfirm }) {
    const handleConfirm = async () => {
        if (onConfirm && data?.uuid) {
            await onConfirm(data.uuid);
            onClose();
        }
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
            <DialogTitle sx={{ fontSize: '1.3rem', fontWeight: 'bold' }}>ยืนยันการยกเลิกป้ายทะเบียน</DialogTitle>

            <DialogContent
                sx={{
                    fontSize: '1rem',
                    color: '#555',
                    display: 'flex',
                    flexDirection: 'column'
                }}
            >
                <Box
                    sx={{
                        backgroundColor: '#f5f5f5',
                        borderRadius: '8px',
                        padding: '10px 0px 10px 10px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1
                    }}
                >
                    <Box sx={{ display: 'flex', gap: '5px' }}>
                        <Box sx={{ fontWeight: 'bold' }}>ชื่อ-นามสกุล:</Box>
                        <Box>
                            {data?.fistName} {data?.LastName}
                        </Box>
                    </Box>
                    <Box sx={{ display: 'flex', gap: '5px' }}>
                        <Box sx={{ fontWeight: 'bold' }}>ป้ายทะเบียน:</Box>
                        <Box>{data?.plateNumber}</Box>
                    </Box>
                </Box>
            </DialogContent>

            <DialogActions sx={{ justifyContent: 'end' }}>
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

CancelLicenseDialog.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    data: PropTypes.shape({
        uuid: PropTypes.string,
        fistName: PropTypes.string,
        LastName: PropTypes.string,
        plateNumber: PropTypes.string
    }),
    onConfirm: PropTypes.func.isRequired
};

export default CancelLicenseDialog;
