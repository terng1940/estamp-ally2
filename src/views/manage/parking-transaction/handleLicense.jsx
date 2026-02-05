import React, { useState } from 'react';
import { useStores } from 'contexts/StoreContext';
import { observer } from 'mobx-react-lite';
import { licencePlateDto } from 'dto/transaction-overview/licencePlateDto';

import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

import PropTypes from 'prop-types';

function HandleLicense(props) {
    const { open, record, onClose, refresh } = props;
    const original = record ?? {};
    const { changeLicenceplateApiStore, changeLicenceplateStateStore } = useStores();
    const [newLicence, setNewLicence] = useState('');
    const [reasonLicence, setReasonLicence] = useState('');
    const [errorLicence, setErrorLicence] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleConfirmChangeLicence = async () => {
        let hasError = false;

        if (!newLicence.trim()) {
            setErrorLicence((prev) => ({ ...prev, licence: true }));
            hasError = true;
        }
        if (!reasonLicence.trim()) {
            setErrorLicence((prev) => ({ ...prev, reason: true }));
            hasError = true;
        }

        if (hasError) return;

        setLoading(true);

        const body = new licencePlateDto({
            parking_uuid: original,
            licence_plate: newLicence,
            reason: reasonLicence
        });

        const result = await changeLicenceplateApiStore.handleChangeLicenceplateService(body);
        if (!result.error) {
            const updatedList = result.response?.data ?? [];
            changeLicenceplateStateStore.updateChangeLicencepList(updatedList);
            await refresh();
            handleClose();
        }
        setLoading(false);
    };

    const handleClose = () => {
        setNewLicence('');
        setReasonLicence('');
        setErrorLicence(false);
        setLoading(false);
        onClose();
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
            <DialogTitle sx={{ fontSize: '1.5rem', fontWeight: 'bold' }}>แก้ไขทะเบียนรถ</DialogTitle>

            <DialogContent>
                <TextField
                    autoFocus
                    margin="dense"
                    label="ทะเบียนใหม่"
                    type="text"
                    fullWidth
                    variant="outlined"
                    value={newLicence}
                    onChange={(e) => {
                        setNewLicence(e.target.value);
                        setErrorLicence((prev) => ({ ...prev, licence: false }));
                    }}
                    error={errorLicence.licence}
                    helperText={errorLicence.licence ? 'กรุณากรอกทะเบียนใหม่' : ''}
                    sx={{ mt: 1 }}
                />

                <TextField
                    margin="dense"
                    label="เหตุผลที่เปลี่ยน"
                    type="text"
                    fullWidth
                    variant="outlined"
                    multiline
                    minRows={3}
                    value={reasonLicence}
                    onChange={(e) => {
                        setReasonLicence(e.target.value);
                        setErrorLicence((prev) => ({ ...prev, reason: false }));
                    }}
                    error={errorLicence.reason}
                    helperText={errorLicence.reason ? 'กรุณากรอกเหตุผล' : ''}
                    sx={{ mt: 2 }}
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
                    onClick={handleConfirmChangeLicence}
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
export default observer(HandleLicense);
HandleLicense.propTypes = {
    open: PropTypes.bool.isRequired,
    record: PropTypes.shape({
        original: PropTypes.object
    }),
    onClose: PropTypes.func.isRequired,
    refresh: PropTypes.func.isRequired
};
