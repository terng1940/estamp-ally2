import React from 'react';
import PropTypes from 'prop-types';

import GradientCircularProgress from '../progress/GradientCircularProgress';

import Dialog from '@mui/material/Dialog';

const GradientCircularProgressDialog = ({ isLoading }) => {
    return (
        <Dialog
            // onClose={handleClose}
            aria-labelledby="simple-dialog-title"
            open={isLoading}
            PaperProps={{
                sx: {
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    m: 'auto',
                    p: 2
                }
            }}
        >
            <GradientCircularProgress />
        </Dialog>
    );
};

GradientCircularProgressDialog.propTypes = {
    isLoading: PropTypes.bool.isRequired
};

export default GradientCircularProgressDialog;
