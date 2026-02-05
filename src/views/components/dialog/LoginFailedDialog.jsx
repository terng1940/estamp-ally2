import PropTypes from 'prop-types';
import React from 'react';

// material-ui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import Typography from '@mui/material/Typography';

// assets
import imgMain from 'assets/images/auth/img-a2-login.svg';

function LoginFailedDialog({ onClose, content, isOpen }) {
    const handleClose = () => {
        onClose();
    };

    return (
        <Dialog
            onClose={handleClose}
            aria-labelledby="simple-dialog-title"
            open={isOpen}
            PaperProps={{
                sx: {
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    minWidth: '400px',
                    m: 'auto',
                    p: 2
                }
            }}
        >
            {isOpen && (
                <>
                    <img
                        alt="Auth method"
                        src={imgMain}
                        style={{
                            maxWidth: '100%',
                            margin: '0 auto',
                            display: 'block',
                            width: 150,
                            position: 'relative',
                            zIndex: 5,
                            marginBottom: 24
                        }}
                    />
                    <DialogTitle sx={{ color: 'error.main', cursor: 'move' }} id="draggable-dialog-title">
                        เข้าสู่ระบบไม่สำเร็จ!
                    </DialogTitle>
                    <Card>
                        <CardContent sx={{ pt: 0 }}>
                            <Typography variant="body1">{content}</Typography>
                        </CardContent>
                    </Card>
                </>
            )}
        </Dialog>
    );
}

LoginFailedDialog.propTypes = {
    onClose: PropTypes.func.isRequired,
    isOpen: PropTypes.bool.isRequired,
    content: PropTypes.string.isRequired
};

export default LoginFailedDialog;
