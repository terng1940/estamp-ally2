/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useStores } from 'contexts/StoreContext';
import { observer } from 'mobx-react-lite';
import { getParkCode } from 'utils/crypto';
import { PendingDocumentReviewRequestDto } from 'dto/pending-document-review/PendingDocumentReviewRequestDto';
import { RejectiontReasonRequestDto } from 'dto/rejectiont-reason/RejectiontReasonRequestDto';

import RegistrationRequestList from './RegistrationRequestList';
import ImageDialog from 'views/components/dialog/ImageDialog';
import GradientCircularProgressDialog from 'views/components/dialog/GradientCircularProgressDialog';
import LicencePlateFilter from 'views/components/filter/LicencePlateFilter';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import WarningDialog from 'views/components/dialog/WarningDialog';

const ReviewRegistrationRequest = () => {
    const location = useLocation();
    const { pendingDocumentReviewApiStore, documentReviewApiStore, rejectionReasonApiStore } = useStores();
    const { pendingDocumentReviewStateStore, rejectionReasonStateStore } = useStores();
    const { isLoading: isLoadingPendingReview } = pendingDocumentReviewApiStore;
    const { isLoading: isLoadingdocumentReview } = documentReviewApiStore;
    const { isLoading: isRejectionReason } = rejectionReasonApiStore;
    const { total, page, limit, srcImageDialog, documentReviewList, imageDialogTitle } = pendingDocumentReviewStateStore;
    const { isOpenImageDialog, isOpenWarningDialog, titleWarningDialog, contentWarningDialog } = pendingDocumentReviewStateStore;

    const fetchPendingDocumentReview = async (customOffset) => {
        const { filterLicencePlate, offset, limit } = pendingDocumentReviewStateStore;
        const useOffset = customOffset ?? offset;
        const parkCode = getParkCode();
        const body = new PendingDocumentReviewRequestDto({
            parkCode: parkCode,
            licencePlate: filterLicencePlate,
            offset: useOffset,
            limit: limit
        });
        const result = await pendingDocumentReviewApiStore.handlePendingDocumentReviewService(body);
        const { error, response } = result;
        if (error) {
            return;
        }
        const resData = response?.data;
        pendingDocumentReviewStateStore.updatePendingDocumentReviewList(resData?.items ?? []);
        pendingDocumentReviewStateStore.updateTotal(resData?.total ?? 0);
    };

    const fetchGetRejectiontReason = async () => {
        const body = new RejectiontReasonRequestDto({
            sortLang: 'th'
        });
        const result = await rejectionReasonApiStore.handleRejectionReasonAllService(body);
        const { error, response } = result;
        if (error) {
            return;
        }
        const resData = response?.data;
        let rejectionReasonList = [null];
        if (resData && Array.isArray(resData) && resData.length > 0) {
            rejectionReasonList = [null, ...resData];
        }
        rejectionReasonStateStore.updateRejectionReasonList(rejectionReasonList);
    };

    const handleSetPage = (event, value) => {
        const { limit } = pendingDocumentReviewStateStore;
        const p = value;
        const offset = (p - 1) * limit;
        pendingDocumentReviewStateStore.updatePage(p);
        pendingDocumentReviewStateStore.updateOffset(offset);
        fetchPendingDocumentReview(offset);
    };

    const handleOnChangeSearch = (event) => {
        const value = event.target.value;
        if (value == '') {
            pendingDocumentReviewStateStore.updateFilterLicencePlate(value);
            refresh();
        }
    };

    const handleSearch = (value) => {
        pendingDocumentReviewStateStore.updateFilterLicencePlate(value);
        refresh();
    };

    const closeImageDialog = () => {
        pendingDocumentReviewStateStore.updateIsOpenImageDialog(false);
    };

    const closeWarningDialog = () => {
        pendingDocumentReviewStateStore.updateIsOpenWarningDialog(false);
    };

    const refresh = () => {
        fetchPendingDocumentReview();
        fetchGetRejectiontReason();
    };

    useEffect(() => {
        pendingDocumentReviewStateStore.updateLimit(10);
        pendingDocumentReviewStateStore.updatePage(1);
        pendingDocumentReviewStateStore.updateOffset(0);
        pendingDocumentReviewStateStore.updateFilterLicencePlate('');

        pendingDocumentReviewStateStore.updatePendingDocumentReviewList([]);

        fetchPendingDocumentReview();
        fetchGetRejectiontReason();
    }, [location.pathname]);

    const isLoading = isLoadingPendingReview || isLoadingdocumentReview || isRejectionReason;
    const hasData = documentReviewList.length > 0;
    return (
        <Box height={{ xs: '100%', md: 'calc(100vh - 128px)' }} overflow="hidden">
            <Grid sx={{ height: '100%' }}>
                <Box display="flex" flexDirection="column" height="100%">
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6} md={4} lg={2}>
                            <LicencePlateFilter handleChange={handleOnChangeSearch} onSearch={handleSearch} />
                        </Grid>
                    </Grid>
                    {hasData && (
                        <Grid
                            container
                            sx={{
                                padding: '15px 18px',
                                mt: 1,
                                borderRadius: '10px 10px 0px 0px',
                                backgroundColor: '#e3f2fd'
                            }}
                        >
                            <Grid item xs={3}>
                                <Typography component="span" sx={{ fontWeight: 'bolder' }}>
                                    เลขทะเบียน
                                </Typography>
                            </Grid>
                            <Grid item xs={2} sx={{ display: { xs: 'none', sm: 'block' } }}>
                                <Typography component="span" sx={{ fontWeight: 'bold' }}>
                                    ประเภทพาหนะ
                                </Typography>
                            </Grid>
                            <Grid item xs={3}>
                                <Typography component="span" sx={{ display: { xs: 'none', sm: 'block' }, fontWeight: 'bold' }}>
                                    ชื่อ-นามสกุล
                                </Typography>
                            </Grid>
                            <Grid item xs={2}>
                                <Typography component="span" sx={{ display: { xs: 'none', sm: 'block' }, fontWeight: 'bold' }}>
                                    วันที่สมัคร
                                </Typography>
                            </Grid>
                            <Grid container item xs={2} justifyContent="right">
                                <Typography component="span" mr={1} fontWeight="bold"></Typography>
                            </Grid>
                        </Grid>
                    )}
                    <Box py={0} sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto', scrollbarGutter: 'stable' }}>
                        <RegistrationRequestList refresh={refresh} />
                    </Box>

                    {hasData && (
                        <Box
                            sx={{
                                pt: 2,
                                display: 'grid',
                                gridTemplateColumns: '1fr auto 1fr',
                                alignItems: 'center'
                            }}
                        >
                            <Box />
                            <Stack spacing={2} sx={{ justifySelf: 'center' }}>
                                <Pagination
                                    count={Math.ceil(total / limit)}
                                    page={page}
                                    onChange={handleSetPage}
                                    color="primary"
                                    sx={{
                                        '& .MuiPaginationItem-root.Mui-selected': { backgroundColor: '#0e215a' }
                                    }}
                                />
                            </Stack>
                            <FormControl size="small" sx={{ justifySelf: 'end' }}>
                                <InputLabel id="page-size-label">แถวต่อหน้า</InputLabel>
                                <Select
                                    labelId="page-size-label"
                                    label="แถวต่อหน้า"
                                    value={limit}
                                    onChange={(e) => {
                                        const newLimit = e.target.value;
                                        pendingDocumentReviewStateStore.updateLimit(newLimit);
                                        pendingDocumentReviewStateStore.updateOffset(0);
                                        pendingDocumentReviewStateStore.updatePage(1);
                                        fetchPendingDocumentReview();
                                    }}
                                    sx={{ minWidth: 120 }}
                                >
                                    <MenuItem value={10}>10</MenuItem>
                                    <MenuItem value={20}>20</MenuItem>
                                    <MenuItem value={50}>50</MenuItem>
                                    <MenuItem value={100}>100</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>
                    )}
                </Box>
            </Grid>
            <ImageDialog isOpen={isOpenImageDialog} url={srcImageDialog} title={imageDialogTitle} onClose={closeImageDialog} />
            <GradientCircularProgressDialog isLoading={isLoading} />
            <WarningDialog
                isOpen={isOpenWarningDialog}
                title={titleWarningDialog}
                content={contentWarningDialog}
                onClose={closeWarningDialog}
            />
        </Box>
    );
};

export default observer(ReviewRegistrationRequest);
