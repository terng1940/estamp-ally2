import React, { useState, useRef } from 'react';
import { useStores } from 'contexts/StoreContext';
import { UploadFileDto } from 'dto/subscribe-monthly-member-ship/UploadFileDto';
import { EditUploadFileDto } from 'dto/edit-upload-file-member/EditUploadFileDto';

import PropTypes from 'prop-types';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

function EditFileDocumentDialog({ open, onClose, data, onConfirm }) {
    const { uploadFileApiStore, editMonthlySubscriptionApiStore } = useStores();

    const [selectedFile, setSelectedFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef(null);

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    const handleUploadAndEdit = async () => {
        if (!selectedFile) return;
        setLoading(true);

        try {
            const uploadDto = new UploadFileDto({
                file: selectedFile,
                parkUuid: data.parkUuid,
                documentTypeUuid: data.typeDoc
            });

            const formDataToSend = uploadDto.toFormData();
            const uploadResult = await uploadFileApiStore.handleUploadfileService(formDataToSend);

            if (uploadResult.error) {
                throw new Error(uploadResult.message || 'Upload failed');
            }

            const newFileUuid = uploadResult.response?.data?.uuid;

            const editPayload = new EditUploadFileDto({
                memberDocumentUuid: data.docUuid,
                memberFileUuid: newFileUuid
            });

            const editResult = await editMonthlySubscriptionApiStore.handleEditMonthlySubscriptionService(editPayload);

            if (!editResult.error) {
                setSelectedFile(null);
                onConfirm?.();
                onClose();
            }
        } catch (error) {
            console.error('Error during process:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
            <DialogTitle sx={{ fontSize: '1.2rem', fontWeight: 'bold', pb: 1 }}>{data.title}</DialogTitle>

            <DialogContent
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 2,
                    pt: 3,
                    pb: 2
                }}
            >
                <Button
                    variant="outlined"
                    component="label"
                    startIcon={<CloudUploadIcon />}
                    sx={{ width: '100%', py: 4, borderStyle: 'dashed' }}
                >
                    เลือกไฟล์ใหม่
                    <input type="file" hidden ref={fileInputRef} onChange={handleFileChange} accept="image/*,.pdf" />
                </Button>

                {selectedFile && (
                    <Typography variant="body2" sx={{ color: '#2e7d32', fontWeight: 'bold' }}>
                        ไฟล์ที่เลือก: {selectedFile.name}
                    </Typography>
                )}
            </DialogContent>

            <DialogActions sx={{ p: 2, justifyContent: 'center', gap: 1 }}>
                <Button onClick={onClose} color="inherit" disabled={loading}>
                    ยกเลิก
                </Button>
                <Button
                    variant="contained"
                    disabled={!selectedFile || loading}
                    onClick={handleUploadAndEdit}
                    sx={{
                        minWidth: 120,
                        backgroundColor: '#34d32f',
                        '&:hover': { backgroundColor: '#28b324' }
                    }}
                >
                    {loading ? 'กำลังบันทึก...' : 'ยืนยันเปลี่ยนไฟล์'}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

EditFileDocumentDialog.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    data: PropTypes.object,
    onConfirm: PropTypes.func
};

export default EditFileDocumentDialog;
