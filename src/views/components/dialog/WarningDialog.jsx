import React from 'react';
import PropTypes from 'prop-types';

import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/system/Box';

import WarningSign from 'assets/images/warning/warning-sign.png';

const WarningDialog = ({ onClose, title, content, isOpen }) => {
    const handleClose = () => {
        onClose();
    };

    return (
        <Dialog
            onClose={handleClose}
            open={isOpen}
            maxWidth="xs"
            fullWidth
            PaperProps={{
                sx: {
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    p: 2
                }
            }}
        >
            <>
                <Box
                    component="img"
                    src={WarningSign}
                    alt="Dialog Image"
                    sx={{
                        maxWidth: '30%',
                        width: 'auto',
                        height: 'auto',
                        marginBottom: 2
                    }}
                />
                <DialogTitle sx={{ color: 'error.main', cursor: 'move' }} id="draggable-dialog-title">
                    {title}
                </DialogTitle>
                <Card>
                    <CardContent sx={{ pt: 0 }}>
                        <Typography variant="body1">{content}</Typography>
                    </CardContent>
                </Card>
            </>
        </Dialog>
    );
};

WarningDialog.propTypes = {
    onClose: PropTypes.func.isRequired,
    isOpen: PropTypes.bool.isRequired,
    title: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired
};

export default WarningDialog;
