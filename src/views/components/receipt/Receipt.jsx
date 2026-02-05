// views/components/receipt/SimpleReceiptPrint.jsx
import React, { useEffect, useState } from 'react';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import logoMrt from 'assets/images/mrt.png';
import ZoomIn from '@mui/icons-material/ZoomIn';
import ZoomOut from '@mui/icons-material/ZoomOut';
import Restore from '@mui/icons-material/Restore';
import PrintIcon from '@mui/icons-material/Print';

const SimpleReceiptPrint = ({ receiptData, onClose }) => {
    const [logoBase64, setLogoBase64] = useState('');
    const [isLogoLoaded, setIsLogoLoaded] = useState(false);
    const [zoom, setZoom] = useState(1);

    useEffect(() => {
        fetch(logoMrt)
            .then((res) => res.blob())
            .then((blob) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setLogoBase64(reader.result);
                    setIsLogoLoaded(true);
                };
                reader.readAsDataURL(blob);
            })
            .catch((error) => {
                console.error('Error loading logo:', error);
                setIsLogoLoaded(true); // ยังคงให้พิมพ์ได้แม้โหลดโลโก้ไม่สำเร็จ
            });
    }, []);

    const handlePrint = () => {
        if (!receiptData) {
            alert('ไม่มีข้อมูลใบเสร็จ');
            return;
        }

        const printWindow = window.open('', '_blank');
        const receiptHtml = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>ใบเสร็จรับเงิน</title>
                <style>
                    @import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500&display=swap');
                    
            body { 
                font-family: 'Sarabun', sans-serif; 
                font-size: 11px; 
                line-height: 1.2;
                margin: 0;
                padding: 5mm;
                color: #000;
                background: white;
            }
            
            .container {
                width: 100%;
                height: 100%;
                display: flex;
                flex-direction: column;
            }
            
            .logo-container {
                text-align: center; 
                margin-bottom: 5px;
            }
            
            .header { 
                text-align: center; 
                margin-bottom: 6px; 
                padding-bottom: 5px;
                border-bottom: 1px dashed #000;
            }
            
            .company-info { 
                text-align: center; 
                margin-bottom: 5px; 
            }
            
            .organization { 
                text-align: center; 
                margin-bottom: 5px; 
            }
            
            .transaction-details { 
                margin-bottom: 8px; 
            }
            
            .price-breakdown { 
                border-top: 1px dashed #000; 
                border-bottom: 1px dashed #000; 
                padding: 6px 0; 
                margin-bottom: 6px; 
                flex-grow: 1;
            }
            .price-breakdown span {
                font-size: 14px;
            }
            
            .footer { 
                text-align: center; 
                margin-top: 10px; 
                font-size: 10px; 
                color: #666; 
            }
            
            .row { 
                display: flex; 
                justify-content: space-between; 
                margin: 2px 0; 
            }
            
            h2 {
                margin: 0 0 3px 0; 
                font-size: 14px; 
                font-weight: bold;
            }
            
            p {
                margin: 1px 0;
            }
            
          
            
            @media print {
                body {
                    margin: 0;
                    padding: 5mm;
                    width: 80mm;
                    height: 80mm;
                    -webkit-print-color-adjust: exact;
                    print-color-adjust: exact;
                }
                .bodyReceipt{
                    border: 1px solid #000;
                    padding: 20px;
                }
            }
                </style>
            </head>
            <body>
                <div class="bodyReceipt">
                ${
                    logoBase64
                        ? `<div class="logo-container">
                                <img src="${logoBase64}" alt="logo" width="80" />
                           </div>`
                        : ''
                }
                
                <div class="header">
                    <h2 style="margin: 0 0 5px 0; font-size: 18px; font-weight: bold;">ใบเสร็จรับเงิน/ใบกำกับภาษีอย่างย่อ</h2>
                    <p style="margin: 0; font-size: 16px;">หมายเลขใบเสร็จ</p>
                    <p style="margin: 0; font-size: 16px; font-weight: bold;">${receiptData.reference_no || '-'}</p>
                </div>
                
                <div class="company-info">
                    <p style="margin: 2px 0; font-size: 16px; font-weight: bold;">${receiptData.organization || '-'}</p>
                    <p style="margin-top: 12px; font-size: 14px;">เลขประจำตัวผู้เสียภาษี ${receiptData.tax_id || '-'}</p>
                </div>
                
                <div class="organization">
                    <p style="margin: 12px 0px; font-size: 14px;">${receiptData.organization || '-'} ${receiptData.address_th || ''}</p>
                </div>
                
                <div class="transaction-details">
                    <p style="margin: 3px 0; font-size: 14px;">สาขาที่: ${receiptData.branch || '-'}</p>
                    <p style="margin: 3px 0; font-size: 14px;">สถานที่: ${receiptData.location || '-'}</p>
                </div>
                
                <div class="price-breakdown">
                    <div class="row">
                        <span>รับชำระโดย:</span>
                        <span>${receiptData.payment_method || '-'}</span>
                    </div>
                    <div class="row">
                        <span>หมายเลขทะเบียน:</span>
                        <span>${receiptData.license_plate || '-'}</span>
                    </div>
                    <div class="row">
                        <span>เวลาเข้า:</span>
                        <span>${receiptData.date_in || '-'}</span>
                    </div>
                    <div class="row">
                        <span>เวลาออก:</span>
                        <span>${receiptData.date_out || '-'}</span>
                    </div>
                    <div class="row">
                        <span>ค่าจอดรถ (V):</span>
                        <span>${parseFloat(receiptData.amount_include_vat || 0).toFixed(2)} บาท</span>
                    </div>
                    <div class="row">
                        <span>ค่าปรับ (N):</span>
                        <span>${parseFloat(receiptData.fine || 0).toFixed(2)} บาท</span>
                    </div>
                    <div class="row">
                        <span>ส่วนลด:</span>
                        <span>${parseFloat(receiptData.discount || 0).toFixed(2)} บาท</span>
                    </div>
                    <div class="row">
                        <span>จ่ายแล้ว:</span>
                        <span>${parseFloat(receiptData.amount_paid_total || 0).toFixed(2)} บาท</span>
                    </div>
                    <div class="row">
                        <span>จำนวนเงิน:</span>
                        <span>${parseFloat(receiptData.amount_paid || 0).toFixed(2)} บาท</span>
                    </div>
                   
                </div>
                
                <div class="footer">
                    <p style="margin: 5px 0;">V = VAT , N = NON VAT</p>
                    <p style="margin: 5px 0;">ขอบคุณที่ใช้บริการ</p>
                    <p style="margin: 5px 0;">กรุณาเก็บใบเสร็จรับเงินไว้เป็นหลักฐาน</p>
                    <p style="margin: 5px 0;">ในการยืนยันการใช้บริการ</p>
                </div>
                </div>
                <script>
                    window.onload = function() {
                        window.print();
                        setTimeout(function() {
                            window.close();
                        }, 500);
                    };
                </script>
            </body>
            </html>
        `;

        printWindow.document.write(receiptHtml);
        printWindow.document.close();
    };

    if (!receiptData) return null;

    return (
        <Box>
            <Box
                sx={{
                    position: 'relative',
                    width: '100%',
                    height: { xs: '60vh', md: '70vh' },
                    border: '1px solid #ccc',
                    overflow: 'auto',
                    borderRadius: '8px',
                    background: '#fff',
                    p: 1
                }}
            >
                <Box
                    sx={{
                        transform: `scale(${zoom})`,
                        transformOrigin: 'top left',
                        width: `${100 / zoom}%`
                    }}
                >
                    <Box sx={{ textAlign: 'center', mb: 2 }}>
                        <img src={logoMrt} alt="" width="80" />
                    </Box>

                    <Box sx={{ textAlign: 'center', mb: 2, pb: 1 }}>
                        <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>ใบเสร็จรับเงิน</h2>
                        <p style={{ margin: 0, fontSize: '12px' }}>หมายเลขใบเสร็จ</p>
                        <p style={{ margin: 0, fontSize: '12px' }}>{receiptData.reference_no}</p>
                    </Box>

                    <Box sx={{ textAlign: 'center', mb: 2 }}>
                        <p style={{ margin: '2px 0', fontSize: '12px' }}>{receiptData.organization}</p>
                        <p style={{ margin: '2px 0', fontSize: '12px' }}>เลขประจำตัวผู้เสียภาษี {receiptData.tax_id}</p>
                    </Box>

                    <Box sx={{ textAlign: 'center', mb: 2 }}>
                        <p style={{ margin: '2px 0', fontSize: '12px' }}>
                            {receiptData.organization} {receiptData.address_th}
                        </p>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                        <p style={{ margin: '2px 0', fontSize: '12px' }}>สาขาที่: {receiptData.branch}</p>
                        <p style={{ margin: '2px 0', fontSize: '12px' }}>สถานที่: {receiptData.location}</p>
                    </Box>

                    <Box sx={{ py: 1, mb: 2 }}>
                        {[
                            ['รับชำระโดย:', receiptData.payment_method],
                            ['หมายเลขทะเบียน:', receiptData.license_plate],
                            ['เวลาเข้า:', receiptData.date_in],
                            ['เวลาออก:', receiptData.date_out],
                            ['ค่าจอดรถ (V):', `${parseFloat(receiptData.amount_include_vat || 0).toFixed(2)} บาท`],
                            ['ค่าปรับ (N):', `${parseFloat(receiptData.fine || 0).toFixed(2)} บาท`],
                            ['ส่วนลด:', `${parseFloat(receiptData.discount || 0).toFixed(2)} บาท`],
                            ['จ่ายแล้ว:', `${parseFloat(receiptData.amount_paid_total || 0).toFixed(2)} บาท`],
                            ['จำนวนเงิน:', `${parseFloat(receiptData.amount_paid || 0).toFixed(2)} บาท`]
                        ].map(([label, value], i) => (
                            <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between', my: 0.7 }}>
                                <span style={{ fontSize: '12px' }}>{label}</span>
                                <span style={{ fontSize: '12px' }}>{value}</span>
                            </Box>
                        ))}
                    </Box>

                    <Box sx={{ textAlign: 'center', pt: 1, fontSize: '12px', color: '#666', borderTop: '1px dashed #000' }}>
                        <p style={{ margin: '5px 0' }}>V = VAT , N = NON VAT</p>
                        <p style={{ margin: '5px 0' }}>ขอบคุณที่ใช้บริการ</p>
                        <p style={{ margin: '5px 0' }}>กรุณาเก็บใบเสร็จรับเงินไว้เป็นหลักฐาน</p>
                        <p style={{ margin: '5px 0' }}>ในการยืนยันการใช้บริการ</p>
                    </Box>
                </Box>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box
                    sx={{
                        flex: 1,
                        overflow: 'auto',
                        background: '#fff'
                    }}
                >
                    <Box
                        sx={{
                            transform: `scale(${zoom})`,
                            transformOrigin: 'top left',
                            width: `${100 / zoom}%`
                        }}
                    ></Box>
                </Box>

                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >
                    <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button variant="contained" startIcon={<ZoomIn />} onClick={() => setZoom(zoom + 0.1)}>
                            ซูมเข้า
                        </Button>
                        <Button variant="contained" startIcon={<ZoomOut />} onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}>
                            ซูมออก
                        </Button>
                        <Button
                            variant="contained"
                            startIcon={<Restore />}
                            sx={{ backgroundColor: '#0e215a', '&:hover': { backgroundColor: '#0e215aee' } }}
                            onClick={() => setZoom(1)}
                        >
                            รีเซ๊ต
                        </Button>
                    </Box>

                    <Button
                        variant="contained"
                        sx={{
                            backgroundColor: '#34d32fff',
                            '&:hover': { backgroundColor: '#34d32fc0' }
                        }}
                        startIcon={<PrintIcon />}
                        size="medium"
                        onClick={handlePrint}
                    >
                        พิมพ์ใบเสร็จ
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};

export default SimpleReceiptPrint;
