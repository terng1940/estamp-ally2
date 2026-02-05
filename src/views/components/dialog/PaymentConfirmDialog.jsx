import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import DialogContent from '@mui/material/DialogContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import PropTypes from 'prop-types';

export default function PaymentConfirmDialog({
    open = false,
    title,
    amount,
    content,
    confirmText = 'ยืนยัน',
    cancelText = 'ยกเลิก',
    onClose,
    onConfirm
}) {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xs"
            fullWidth
            PaperProps={{
                sx: {
                    p: 0,
                    m: 0
                }
            }}
        >
            {title && <DialogTitle sx={{ backgroundColor: '#0e215a', color: 'white' }}>{title}</DialogTitle>}
            {content && (
                <DialogContent sx={{ mt: 4, p: 0 }}>
                    <Box sx={{ textAlign: 'center', py: 2 }}>
                        <Typography variant="h3" component="h3" color="primary" fontWeight="bold" gutterBottom>
                            {amount ? `${amount} บาท` : '-'}
                        </Typography>
                        <Typography variant="body2" component="p" color="text.secondary">
                            {content}
                        </Typography>
                    </Box>
                </DialogContent>
            )}
            <DialogActions sx={{ p: 3, gap: 0 }}>
                <Button
                    onClick={() => onClose?.()}
                    variant="contained"
                    sx={{
                        backgroundColor: '#d32f2f',
                        '&:hover': { backgroundColor: '#b71c1c' }
                    }}
                >
                    {cancelText}
                </Button>
                <Button
                    onClick={() => onConfirm?.()}
                    variant="contained"
                    sx={{
                        backgroundColor: '#34d32fff',
                        '&:hover': { backgroundColor: '#34d32fc0' }
                    }}
                >
                    {confirmText}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

PaymentConfirmDialog.propTypes = {
    open: PropTypes.bool,
    title: PropTypes.string,
    amount: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    content: PropTypes.string,
    confirmText: PropTypes.string,
    cancelText: PropTypes.string,
    onClose: PropTypes.func,
    onConfirm: PropTypes.func
};
