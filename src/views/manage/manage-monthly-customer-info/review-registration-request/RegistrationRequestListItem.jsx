/* eslint-disable react/prop-types */
import React, { useState, useEffect } from 'react';
import { useStores } from 'contexts/StoreContext';
import { getFontColor, getMemberRegistrationStatus } from 'utils/util';
import { DocumentReviewRequestDto } from 'dto/document-review/DocumentReviewRequestDto';

import styles from './RegistrationRequestListItem.module.scss';
import DocumentListItem from './DocumentListItem';
import RegistrationDetail from './RegistrationDetail';

import Accordion from '@mui/material/Accordion';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import dayjs from 'dayjs';

const RegistrationRequestListItem = (props) => {
    const { item, refresh } = props;
    const { vehicle, member_documents, member_registration_detail } = item;
    const { documentReviewApiStore, pendingDocumentReviewStateStore } = useStores();

    const { updateTitleWarningDialog, updateContentWarningDialog, updateIsOpenWarningDialog } = pendingDocumentReviewStateStore;
    const [expanded, setExpanded] = useState(false);

    const statusObj = getMemberRegistrationStatus(item.status);

    const [docStates, setDocStates] = useState(
        member_documents.map((doc) => ({
            memberDocumentUuid: doc.uuid,
            rejectionReasonUuid: doc.rejection_reason_uuid,
            status: doc.status,
            documentType: doc.document_type,
            memberFile: doc.member_file
        }))
    );

    const handleSubmitDocumentReview = async () => {
        const memberRegisUuid = item?.uuid;
        const body = new DocumentReviewRequestDto({ memberRegisUuid: memberRegisUuid, memberDocuments: docStates });
        const result = await documentReviewApiStore.handleDocumentReviewService(body);
        const { error } = result;
        if (error) {
            if (error?.statusCode == 400) {
                const messageCode = error?.messageCode;
                if (messageCode == 'MUST_REVIEW_ALL_DOCUMENTS') {
                    updateTitleWarningDialog('ตรวจสอบเอกสารไม่สำเร็จ');
                    updateContentWarningDialog('เอกสารทั้งหมดจะต้องผ่านการตรวจสอบเรียบร้อยแล้วก่อนบันทึก');
                    updateIsOpenWarningDialog(true);
                    return;
                } else if (messageCode == 'REJECTION_REASON_REQUIRED') {
                    updateTitleWarningDialog('ตรวจสอบเอกสารไม่สำเร็จ');
                    updateContentWarningDialog('หากปฏิเสธเอกสาร ต้องระบุเหตุผลในการปฏิเสธ');
                    updateIsOpenWarningDialog(true);
                    return;
                }
            }
            return;
        }
        refresh();
    };

    const handleToggleExpanded = () => {
        setExpanded((prev) => !prev);
    };

    const updateDocStatus = (docUuid, status) => {
        setDocStates((prev) =>
            prev.map((doc) => {
                return doc.memberDocumentUuid === docUuid ? { ...doc, status } : doc;
            })
        );
    };

    const updateRejectionReason = (docUuid, rejectionReasonUuid) => {
        setDocStates((prev) =>
            prev.map((doc) => {
                return doc.memberDocumentUuid === docUuid ? { ...doc, rejectionReasonUuid } : doc;
            })
        );
    };

    useEffect(() => {
        setExpanded(false);
    }, [item]);

    let name = null;
    const firstNameEn = member_registration_detail?.first_name_en;
    const lastNameEn = member_registration_detail?.last_name_en;
    const firstNameTh = member_registration_detail?.first_name_th;
    const lastNameTh = member_registration_detail?.last_name_th;
    const createDate = dayjs(item.created_at).format('DD/MM/YYYY HH:mm:ss น.');
    if (firstNameEn != null || lastNameEn != null) {
        name = `${firstNameEn} ${lastNameEn}`;
    }
    if (firstNameTh != null || lastNameTh != null) {
        name = `${firstNameTh} ${lastNameTh}`;
    }

    return (
        <div>
            <Accordion expanded={expanded} onChange={handleToggleExpanded}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel3-content" id="panel3-header">
                    <Grid container>
                        <Grid item xs={3}>
                            <Typography component="span" sx={{ fontWeight: 'bold', color: 'gray' }}>
                                {vehicle?.plate_number} | {vehicle?.plate_province}
                            </Typography>
                        </Grid>
                        <Grid item xs={2} sx={{ display: { xs: 'none', sm: 'block' }, pl: 1 }}>
                            <Typography component="span">{vehicle?.vehicle_type?.name_th ?? '-'}</Typography>
                        </Grid>
                        <Grid item xs={3}>
                            <Typography component="span" sx={{ display: { xs: 'none', sm: 'block' }, pl: 1 }}>
                                {name ?? '-'}
                            </Typography>
                        </Grid>
                        <Grid item xs={2}>
                            <Typography component="span" sx={{ display: { xs: 'none', sm: 'block' }, pl: 1.5 }}>
                                {createDate ?? '-'}
                            </Typography>
                        </Grid>
                        <Grid container item xs={2} justifyContent="right">
                            <Typography component="span" mr={1} fontWeight="bold" color={getFontColor(statusObj.color)}>
                                {statusObj?.label ?? '-'}
                            </Typography>
                        </Grid>
                    </Grid>
                </AccordionSummary>
                <AccordionDetails>
                    <RegistrationDetail item={item} />
                    {docStates?.length > 0 && <Divider sx={{ marginTop: 2, marginBottom: 2 }} />}
                    {docStates.map((member_doc, index) => (
                        <React.Fragment key={member_doc.memberDocumentUuid}>
                            <Box sx={{ marginBottom: index < docStates.length - 1 ? 1 : 0 }}>
                                <DocumentListItem
                                    item={member_doc}
                                    updateDocStatus={updateDocStatus}
                                    updateRejectionReason={updateRejectionReason}
                                />
                            </Box>
                        </React.Fragment>
                    ))}
                </AccordionDetails>
                <AccordionActions>
                    <Button variant="contained" size="small" sx={{ backgroundColor: '#0e215a' }} onClick={handleSubmitDocumentReview}>
                        บันทึก
                    </Button>
                </AccordionActions>
            </Accordion>
        </div>
    );
};

export default RegistrationRequestListItem;
