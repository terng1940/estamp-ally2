import React, { useEffect, useState } from 'react';
import { useStores } from 'contexts/StoreContext';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import ImageDialog from 'views/components/dialog/ImageDialog';
import GradientCircularProgressDialog from 'views/components/dialog/GradientCircularProgressDialog';
import WarningDialog from 'views/components/dialog/WarningDialog';
import { getParkCode } from 'utils/crypto';
// import { TransactionOverviewDto } from 'dto/transaction-overview/TransactionAllDto';
import ListEmpty from 'views/components/empty/ListEmpty';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
dayjs.extend(duration);
import StartDateTimePicker from 'views/components/datet-time-picker/startDateTimepicker';
import EndDateTimePicker from 'views/components/datet-time-picker/endDateTimepicker';


const ReprintReport = () => {
    const { transactionApiStore } = useStores();
    const { transactionStateStore } = useStores();
    const { total, page, limit, srcImageDialog, filterLicencePlate } = transactionStateStore;
    const [documentReviewList, setDocumentReviewList] = useState([]);
    const [startDate, setStartDate] = useState(dayjs().hour(5).minute(0).second(0));
    const [endDate, setEndDate] = useState(dayjs());

    const { isOpenImageDialog, isOpenWarningDialog, titleWarningDialog, contentWarningDialog } = transactionStateStore;
    const { isLoading: isLoadingPendingReview } = transactionApiStore;
    const isLoading = isLoadingPendingReview;

    const fetchPendingDocumentReview = async () => {
        const { offset, limit } = transactionStateStore;
        const parkCode = getParkCode();

        const startDateTimeStr = startDate ? startDate.format('YYYY-MM-DDTHH:mm:ss') : null;
        const endDateTimeStr = endDate ? endDate.format('YYYY-MM-DDTHH:mm:ss') : null;

        // const body = new TransactionOverviewDto({
        //     parkCode,
        //     licencePlate: filterLicencePlate,
        //     vehicleTypeCode: "ALL",
        //     offset,
        //     limit,
        //     startDateTime: startDateTimeStr,
        //     endDateTime: endDateTimeStr
        // });

        const result = await transactionApiStore.handleTransactionApiStore(body);
        const { response } = result;
        if (result.error) return;
        setDocumentReviewList(result.response?.data?.items ?? []);

        const resData = response?.data;
        transactionStateStore.updatePendingDocumentReviewList(resData?.items ?? []);
        transactionStateStore.updateTotal(resData?.total ?? 0);
    };

    const handleSetPage = (event, value) => {
        const offset = (value - 1) * limit;
        transactionStateStore.updatePage(value);
        transactionStateStore.updateOffset(offset);
        fetchPendingDocumentReview();
    };

    const handleDownloadCSV = async () => {
        const parkCode = getParkCode();
        const startDateTimeStr = startDate ? startDate.format('YYYY-MM-DDTHH:mm:ss') : null;
        const endDateTimeStr = endDate ? endDate.format('YYYY-MM-DDTHH:mm:ss') : null;

        const body = new ParkingReportDto({
            parkCode,             // <-- constructor จะ map ให้เป็น park_code
            startDate: startDateTimeStr, // <-- map เป็น start_date
            endDate: endDateTimeStr      // <-- map เป็น end_date
        });

        // const result = await parkingReportApiStore.handleParkingRerportService(body);
        // if (result.error) {
        //     console.error("Download CSV failed", result.error);
        //     return;
        // }

        // // ถ้า backend คืนมาเป็น blob csv
        // const url = window.URL.createObjectURL(new Blob([result.data]));
        // const link = document.createElement("a");
        // link.href = url;
        // link.setAttribute("download", "parking-report.csv");
        // document.body.appendChild(link);
        // link.click();
        // link.remove();
    };

    const closeImageDialog = () => transactionStateStore.updateIsOpenImageDialog(false);
    const closeWarningDialog = () => transactionStateStore.updateIsOpenWarningDialog(false);

    useEffect(() => {
        fetchPendingDocumentReview();
    }, [startDate, endDate, filterLicencePlate]);

    return (
        <Box height={{ xs: "100%", md: "calc(100vh - 128px)" }} overflow="hidden">
            <Grid sx={{ height: '100%' }}>
                <Box display="flex" flexDirection="column" height="100%">
                    <Box sx={{
                        mb: 0,
                        mt: 1,
                        display: 'flex',
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: "10px"
                    }}>
                        {/* ส่วน DateTimePicker */}
                        <Box sx={{
                            display: 'flex',
                            gap: "8px",
                            flexWrap: "wrap",
                            flex: 1,

                        }} >
                            <Box sx={{
                                width: { xs: "100%", sm: "260px" }, // เพิ่มความกว้างเล็กน้อย
                            }}>
                                <StartDateTimePicker
                                    value={startDate}
                                    onChange={setStartDate}
                                    maxDateTime={dayjs()}
                                />
                            </Box>
                            <Box sx={{
                                width: { xs: "100%", sm: "260px" },
                            }}>
                                <EndDateTimePicker
                                    value={endDate}
                                    onChange={setEndDate}
                                    maxDateTime={dayjs()}
                                />
                            </Box>
                        </Box>
                        <Box sx={{
                            minWidth: { xs: "100%", sm: "140px" },
                            width: { xs: "100%", sm: "140px" },
                            display: "flex",
                            justifyContent: { xs: "flex-start", sm: "flex-end" }
                        }}>
                            <Button
                                variant="outlined"
                                color="primary"
                                component="span"
                                onClick={handleDownloadCSV}
                                sx={{
                                    backgroundColor: "white",
                                    fontWeight: "bold",
                                    height: '86%', // ความสูงเท่ากับ DateTimePicker
                                    width: '100%',  // ความกว้างเต็ม Container
                                    py: 1.5, // padding แนวตั้ง
                                    border: "1px solid"
                                }}
                            >
                                ดาวน์โหลดรายงาน
                            </Button>
                        </Box>
                    </Box>

                    <Box py={1} sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                        {/* {documentReviewList.length === 0 && !isLoading ? (
                           <Box sx={{
                                padding: {xs:"0%",md:"7%"},
                                '& .MuiCardMedia-img': {
                                    width: { xs: "100%", sm: "100%", md: "auto" },
                                    height: { xs: "auto", sm: "auto", md: "100%" }
                                }
                            }}>
                                <ListEmpty />
                            </Box>
                        ) : ( */}
                        <Paper sx={{ width: '100%', overflow: 'hidden', padding: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
                            <TableContainer sx={{ flex: '1 1 auto', overflowY: 'auto' }}>
                                <Table stickyHeader sx={{ tableLayout: 'fixed' }}>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell sx={{ '&.MuiTableCell-head': { fontWeight: 'bold' }, width: "15%", backgroundColor: 'primary.light', color: 'white' }}>เลขทะเบียน</TableCell>
                                            <TableCell sx={{ '&.MuiTableCell-head': { fontWeight: 'bold' }, width: "15%", backgroundColor: 'primary.light', color: 'white' }}>พนักงานที่ทำ Reprint</TableCell>
                                            <TableCell sx={{ '&.MuiTableCell-head': { fontWeight: 'bold' }, width: "15%", backgroundColor: 'primary.light', color: 'white' }}>เหตุผล</TableCell>
                                            <TableCell sx={{ '&.MuiTableCell-head': { fontWeight: 'bold' }, width: "15%", backgroundColor: 'primary.light', color: 'white' }}>เวลาทำ Reprint</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {/* {documentReviewList.map((row) => ( */}
                                        {/* <TableRow key={row.uuid} sx={{ '& > td': { pl: 1.7, pb: 2, pt: 2, pr: 0, border: 'none', borderBottom: '1px solid #e0e0e041' } }}> */}
                                        <TableRow sx={{ '& > td': { pl: 1.7, pb: 2, pt: 2, pr: 0, border: 'none', borderBottom: '1px solid #e0e0e041' } }}>
                                            <TableCell>
                                                กก1111 | นครศรีธรรมราช
                                            </TableCell>
                                            <TableCell>
                                                email@email.com
                                            </TableCell>
                                            <TableCell>
                                                ทำหาย
                                            </TableCell>
                                            <TableCell>
                                                10:05:01
                                            </TableCell>
                                        </TableRow>
                                        {/* ))} */}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Paper>
                        {/* )} */}
                    </Box>

                    {/* Pagination */}
                    <Box display="flex" justifyContent="center" alignItems="center">
                        <Pagination
                            count={Math.ceil(total / limit)}
                            page={page}
                            onChange={handleSetPage}
                            color="primary"
                        />
                    </Box>
                </Box>
            </Grid>

            <ImageDialog isOpen={isOpenImageDialog} url={srcImageDialog} onClose={closeImageDialog} />
            <GradientCircularProgressDialog isLoading={isLoading} />
            <WarningDialog
                isOpen={isOpenWarningDialog}
                title={titleWarningDialog}
                content={contentWarningDialog}
                onClose={closeWarningDialog}
            />
        </Box>
    );

}
export default ReprintReport;


