import React, { useEffect, useState, useCallback } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import useAuth from 'hooks/useAuth';
import { generateToken } from 'utils/jwt-token-shift';
import QRCode from 'react-qr-code';
import dayjs from 'dayjs';

const ChangeShift = () => {
    const { user } = useAuth();
    const [qrCodeUrl, setQrCodeUrl] = useState('');
    const [expiryDate, setExpiryDate] = useState('');

    const generateQRFromExistingToken = useCallback(async () => {
        const expQrcode = dayjs().add(30, 'minute').format('YYYY-MM-DDTHH:mm:ss.SSS');
        const payload = {
            admin_uuid: user.uuid,
            expiry_datetime: expQrcode
        };

        const jwtShift = await generateToken(payload);
        if (!jwtShift) {
            return;
        }

        setQrCodeUrl(jwtShift);
        setExpiryDate(expQrcode);
    }, [user.uuid]); 

    useEffect(() => {
        generateQRFromExistingToken();
    }, [generateQRFromExistingToken]);

    return (
        <>
            <Box
                sx={{
                    padding: 2,
                    textAlign: 'center',
                    maxWidth: 4000,
                    margin: '0 auto',
                    backgroundColor: '#fff',
                    borderRadius: 2,
                    boxShadow: 3
                }}
            >
                <Box mb="15px">
                    <Typography fontSize="25px" fontWeight="bold">
                        QR Code สำหรับจัดการระบบตัดกะ
                    </Typography>
                </Box>
                <Box>
                    <>
                        <QRCode value={qrCodeUrl} size={250} />
                        <Typography variant="body2" sx={{ marginTop: 2, fontSize: '1rem' }}>
                            หมดอายุ: {dayjs(expiryDate).format('DD/MM/YYYY HH:mm น.')}
                        </Typography>
                    </>

                    <Button variant="contained" onClick={generateQRFromExistingToken} sx={{ marginTop: 2, backgroundColor: '#0e215a' }}>
                        รีเฟลซ
                    </Button>
                </Box>
            </Box>
        </>
    );
};

export default ChangeShift;
