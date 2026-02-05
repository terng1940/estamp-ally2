import React, { useState } from 'react';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import ZoomIn from '@mui/icons-material/ZoomIn';
import ZoomOut from '@mui/icons-material/ZoomOut';
import Restore from '@mui/icons-material/Restore';

const ImageDialog = ({ title, onClose, url, isOpen }) => {
    const [zoom, setZoom] = useState(1);
    const [isDragging, setIsDragging] = useState(false);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const [startPoint, setStartPoint] = useState({ x: 0, y: 0 });

    const handleMouseDown = (e) => {
        setIsDragging(true);
        setStartPoint({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    };

    const handleCloseInternal = () => {
        setZoom(1);
        setPan({ x: 0, y: 0 });
        setIsDragging(false);

        onClose();
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        setPan({
            x: e.clientX - startPoint.x,
            y: e.clientY - startPoint.y
        });
    };

    const handleMouseUp = () => setIsDragging(false);
    const handleMouseLeave = () => setIsDragging(false);

    return (
        <Dialog onClose={handleCloseInternal} open={isOpen} maxWidth="md" fullWidth={false} PaperProps={{ sx: { p: 1.5 } }}>
            <DialogTitle sx={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{title}</DialogTitle>
            <DialogContent
                sx={{
                    p: 0,
                    height: '90vh',
                    overflow: 'auto',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    cursor: isDragging ? 'grabbing' : 'grab'
                }}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseLeave}
            >
                <Box
                    onMouseDown={handleMouseDown}
                    sx={{
                        display: 'inline-block',
                        transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                        transformOrigin: 'top center',
                        userSelect: 'none'
                    }}
                >
                    <img
                        src={url}
                        alt="Dialog Image"
                        style={{
                            maxWidth: '100%',
                            height: 'auto',
                            display: 'block',
                            pointerEvents: 'none'
                        }}
                    />
                </Box>
            </DialogContent>
            <DialogActions sx={{ justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button variant="contained" startIcon={<ZoomIn />} onClick={() => setZoom(Math.min(zoom + 0.1, 4))}>
                        ซูมเข้า
                    </Button>
                    <Button variant="contained" startIcon={<ZoomOut />} onClick={() => setZoom(Math.max(zoom - 0.1, 0.3))}>
                        ซูมออก
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<Restore />}
                        sx={{ backgroundColor: '#0e215a', '&:hover': { backgroundColor: '#0e215aee' } }}
                        onClick={() => {
                            setZoom(1);
                            setPan({ x: 0, y: 0 });
                        }}
                    >
                        รีเซ็ต
                    </Button>
                </Box>

                <Box />
            </DialogActions>
        </Dialog>
    );
};

ImageDialog.propTypes = {
    onClose: PropTypes.func.isRequired,
    isOpen: PropTypes.bool.isRequired,
    url: PropTypes.string.isRequired
};

export default ImageDialog;
