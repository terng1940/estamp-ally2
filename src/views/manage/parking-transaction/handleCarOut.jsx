import React, { useState } from 'react';
import { useStores } from 'contexts/StoreContext';
import { observer } from 'mobx-react-lite';
import { StamptimeoutDTO } from 'dto/transaction-overview/StamptimeoutDTO';

import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

import PropTypes from 'prop-types';

function HandleCarOut(props) {
    const { open, record, onClose, refresh } = props;
    const original = record ?? {};
    const { stampTimeoutApiStore, stampTimeoutStateStore } = useStores();
    const [reason, setReason] = useState('');
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleConfirmCarOut = async () => {
        if (!reason.trim()) {
            setError(true);
            return;
        }
        setLoading(true);

        const body = new StamptimeoutDTO({
            parking_uuid: original,
            reason: reason
        });

        const result = await stampTimeoutApiStore.handleStampTimeoutService(body);
        if (!result.error) {
            const updatedList = result.response?.data ?? [];
            stampTimeoutStateStore.updateStampTimeoutList(updatedList);
            await refresh();
            handleClose();
        }
        setLoading(false);
    };

    const handleClose = () => {
        setReason('');
        setError(false);
        setLoading(false);
        onClose();
    };

    const handleReasonChange = (e) => {
        setReason(e.target.value);
        if (e.target.value.trim()) setError(false);
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    boxShadow: 'none',
                    padding: 1.5
                }
            }}
            BackdropProps={{
                style: {
                    backgroundColor: 'rgba(0, 0, 0, 0.1)'
                }
            }}
        >
            <DialogTitle sx={{ fontSize: '1.5rem', fontWeight: 'bold' }}>กรอกเหตุผลการนำรถออก</DialogTitle>

            <DialogContent>
                <TextField
                    margin="dense"
                    label="เหตุผล"
                    type="text"
                    fullWidth
                    variant="outlined"
                    multiline
                    minRows={5}
                    value={reason}
                    onChange={handleReasonChange}
                    error={error}
                    helperText={error ? 'กรุณากรอกเหตุผลก่อนยืนยัน' : ''}
                    sx={{ mt: 1 }}
                />
            </DialogContent>

            <DialogActions>
                <Button
                    variant="contained"
                    size="medium"
                    onClick={handleClose}
                    sx={{
                        backgroundColor: '#d32f2f',
                        '&:hover': { backgroundColor: '#b71c1c' }
                    }}
                >
                    ยกเลิก
                </Button>
                <Button
                    variant="contained"
                    size="medium"
                    onClick={handleConfirmCarOut}
                    sx={{
                        backgroundColor: '#34d32fff',
                        '&:hover': { backgroundColor: '#34d32fc0' }
                    }}
                >
                    {loading ? <CircularProgress size={24} color="inherit" /> : 'ยืนยัน'}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
export default observer(HandleCarOut);
HandleCarOut.propTypes = {
    open: PropTypes.bool.isRequired,
    record: PropTypes.shape({
        original: PropTypes.object
    }),
    onClose: PropTypes.func.isRequired,
    refresh: PropTypes.func.isRequired
};
