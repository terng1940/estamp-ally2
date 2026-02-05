import React, { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { useTheme, alpha } from '@mui/material/styles';
import { IconArrowUpRight, IconArrowDownLeft } from '@tabler/icons-react';
import { getEllipsisFileName } from 'utils/util';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import VisibilityIcon from '@mui/icons-material/Visibility';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import CircularProgress from '@mui/material/CircularProgress';
import ZoomIn from '@mui/icons-material/ZoomIn';
import ZoomOut from '@mui/icons-material/ZoomOut';
import Restore from '@mui/icons-material/Restore';

import HandleCarOut from './handleCarOut';
import HandleLicense from './handleLicense';
import PropTypes from 'prop-types';

function TransactionInOut(props) {
    const theme = useTheme();
    const { refresh, record } = props;
    const original = record?.original ?? {};
    const [loadingPreview, setLoadingPreview] = useState(false);
    const [zoom, setZoom] = useState(1);
    const [isDragging, setIsDragging] = useState(false);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const [startPoint, setStartPoint] = useState({ x: 0, y: 0 });
    const [previewTitle, setPreviewTitle] = useState('รูปภาพ');

    const [previewOpen, setPreviewOpen] = useState(false);
    const [previewImage, setPreviewImage] = useState(null);

    const [carOutOpen, setCarOutOpen] = useState(false);
    const [carOutRecord, setCarOutRecord] = useState(null);

    const [carChangeLicense, setChangeLicenceOpen] = useState(false);
    const [carChangeLicenseRecord, setChangeLicenceRecord] = useState(null);

    const handleMouseDown = (e) => {
        setIsDragging(true);
        setStartPoint({ x: e.clientX - pan.x, y: e.clientY - pan.y });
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

    const handleOpenCarOut = () => {
        setCarOutRecord(original.uuid);
        setCarOutOpen(true);
    };

    const handleCloseCarOut = () => {
        setCarOutOpen(false);
        setCarOutRecord(null);
    };

    const handleOpenChangeLicence = () => {
        setChangeLicenceRecord(original.uuid);
        setChangeLicenceOpen(true);
    };

    const handleCloseChangeLicense = () => {
        setChangeLicenceRecord(null);
        setChangeLicenceOpen(false);
    };

    const handlePreviewImage = (url, title) => {
        if (!url) return;

        setLoadingPreview(true);

        const img = new Image();
        img.src = url;

        img.onload = () => {
            setPreviewTitle(title);
            setPreviewImage(url);
            setPreviewOpen(true);
            setLoadingPreview(false);
        };

        img.onerror = () => {
            setLoadingPreview(false);
        };
    };

    const handleClose = () => {
        setPreviewOpen(false);
        setZoom(1);
        setPan({ x: 0, y: 0 });
        setPreviewImage(null);
    };
    return (
        <Box sx={{ mb: 2 }}>
            <Box
                sx={{
                    display: 'flex',
                    gap: '15px',
                    padding: '0px 8px',
                    flexDirection: { xs: 'column', sm: 'row' }
                }}
            >
                <Card
                    sx={{
                        flex: 1,
                        backgroundColor: alpha(theme.palette.success.light, 0.5),
                        borderRadius: '10px',
                        border: '1px solid #d1d1d15e'
                    }}
                >
                    <CardHeader
                        title="ขาเข้า"
                        titleTypographyProps={{
                            fontWeight: 'bold',
                            color: 'grey'
                        }}
                        action={<IconArrowUpRight color="grey" />}
                        sx={{
                            '& .MuiCardHeader-title': { fontSize: '14px' },
                            pb: 0,
                            borderTopLeftRadius: '10px',
                            borderTopRightRadius: '10px'
                        }}
                    />
                    <CardContent sx={{ pt: 1 }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    backgroundColor: 'white',
                                    borderRadius: 1,
                                    p: 1
                                }}
                            >
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1
                                    }}
                                >
                                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                        รูปหน้ารถ:
                                    </Typography>
                                    <Typography variant="body1">
                                        {original.license_plate_time_in_img_location
                                            ? getEllipsisFileName(original.license_plate_time_in_img_location)
                                            : '-'}
                                    </Typography>
                                </Box>
                                <Box>
                                    <Button
                                        onClick={() =>
                                            handlePreviewImage(original.license_plate_time_in_img_location, 'รูปหน้ารถ (ขาเข้า)')
                                        }
                                        disabled={!original.license_plate_time_in_img_location}
                                        color={original.license_plate_time_in_img_location ? 'primary' : 'inherit'}
                                        size="small"
                                        startIcon={<VisibilityIcon />}
                                    ></Button>
                                </Box>
                            </Box>
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    backgroundColor: 'white',
                                    borderRadius: 1,
                                    p: 1
                                }}
                            >
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1
                                    }}
                                >
                                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                        รูปคนขับ:
                                    </Typography>
                                    <Typography variant="body1">
                                        {original.driver_time_in_img_location
                                            ? getEllipsisFileName(original.driver_time_in_img_location)
                                            : '-'}
                                    </Typography>
                                </Box>
                                <Box>
                                    <Button
                                        onClick={() => handlePreviewImage(original.driver_time_in_img_location, 'รูปคนขับ (ขาเข้า)')}
                                        disabled={!original.driver_time_in_img_location}
                                        color={original.driver_time_in_img_location ? 'primary' : 'inherit'}
                                        size="small"
                                        startIcon={<VisibilityIcon />}
                                    ></Button>
                                </Box>
                            </Box>
                        </Box>
                    </CardContent>
                </Card>

                <Card
                    sx={{
                        flex: 1,
                        backgroundColor: alpha(theme.palette.error.light, 0.5),
                        borderRadius: '10px',
                        border: '1px solid #d1d1d15e'
                    }}
                >
                    <CardHeader
                        title="ขาออก"
                        titleTypographyProps={{
                            fontWeight: 'bold',
                            color: 'grey'
                        }}
                        action={<IconArrowDownLeft color="grey" />}
                        sx={{
                            '& .MuiCardHeader-title': { fontSize: '14px' },
                            pb: 0,
                            borderTopLeftRadius: '10px',
                            borderTopRightRadius: '10px'
                        }}
                    />
                    <CardContent sx={{ pt: 1 }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    backgroundColor: 'white',
                                    borderRadius: 1,
                                    p: 1
                                }}
                            >
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1
                                    }}
                                >
                                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                        รูปหน้ารถ:
                                    </Typography>
                                    <Typography variant="body1">
                                        {original.license_plate_time_out_img_location
                                            ? getEllipsisFileName(original.license_plate_time_out_img_location)
                                            : '-'}
                                    </Typography>
                                </Box>
                                <Box>
                                    <Button
                                        onClick={() =>
                                            handlePreviewImage(original.license_plate_time_out_img_location, 'รูปหน้ารถ (ขาออก)')
                                        }
                                        disabled={!original.license_plate_time_out_img_location}
                                        color={original.license_plate_time_out_img_location ? 'primary' : 'inherit'}
                                        size="small"
                                        startIcon={<VisibilityIcon />}
                                    ></Button>
                                </Box>
                            </Box>
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    backgroundColor: 'white',
                                    borderRadius: 1,
                                    p: 1
                                }}
                            >
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1
                                    }}
                                >
                                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                        รูปคนขับ:
                                    </Typography>
                                    <Typography variant="body1">
                                        {original.driver_time_out_img_location
                                            ? getEllipsisFileName(original.driver_time_out_img_location)
                                            : '-'}
                                    </Typography>
                                </Box>
                                <Box>
                                    <Button
                                        onClick={() => handlePreviewImage(original.driver_time_out_img_location, 'รูปคนขับ (ขาออก)')}
                                        disabled={!original.driver_time_out_img_location}
                                        color={original.driver_time_out_img_location ? 'primary' : 'inherit'}
                                        size="small"
                                        startIcon={<VisibilityIcon />}
                                    ></Button>
                                </Box>
                            </Box>
                        </Box>
                    </CardContent>
                </Card>
            </Box>
            <Box
                sx={{
                    display: 'flex',
                    width: '100%',
                    padding: '8px 0px 0px 0px',
                    justifyContent: 'flex-end',
                    margin: 0,
                    gap: '0px'
                }}
            >
                <Button
                    variant="contained"
                    size="small"
                    sx={{
                        mr: 1,
                        backgroundColor: '#0e215a',
                        '&:hover': {
                            backgroundColor: '#1a2f7ae8'
                        }
                    }}
                    onClick={handleOpenCarOut}
                    disabled={!!original.parking_datetime_out}
                >
                    นำรถออก
                </Button>
                <Button
                    variant="contained"
                    size="small"
                    sx={{
                        mr: 1,
                        backgroundColor: '#3551a3e0',
                        '&:hover': {
                            backgroundColor: '#3550a3a2'
                        }
                    }}
                    onClick={handleOpenChangeLicence}
                >
                    แก้ไขทะเบียนรถ
                </Button>
            </Box>

            <HandleCarOut open={carOutOpen} record={carOutRecord} onClose={handleCloseCarOut} refresh={refresh} />
            <HandleLicense open={carChangeLicense} record={carChangeLicenseRecord} onClose={handleCloseChangeLicense} refresh={refresh} />

            <Dialog open={previewOpen} onClose={handleClose} maxWidth="md" fullWidth PaperProps={{ sx: { p: 1.5 } }}>
                <DialogTitle sx={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{previewTitle}</DialogTitle>
                <DialogContent
                    sx={{
                        p: 0,
                        height: '50vh',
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
                    {previewImage && (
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
                                src={previewImage}
                                alt="Preview"
                                style={{
                                    maxWidth: '100%',
                                    height: 'auto',
                                    display: 'block',
                                    pointerEvents: 'none'
                                }}
                            />
                        </Box>
                    )}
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

            {loadingPreview && (
                <Box
                    sx={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        backgroundColor: 'rgba(0, 0, 0, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 2000
                    }}
                >
                    <CircularProgress />
                </Box>
            )}
        </Box>
    );
}
export default observer(TransactionInOut);
TransactionInOut.propTypes = {
    refresh: PropTypes.func.isRequired,
    record: PropTypes.shape({
        original: PropTypes.object
    }).isRequired
};
