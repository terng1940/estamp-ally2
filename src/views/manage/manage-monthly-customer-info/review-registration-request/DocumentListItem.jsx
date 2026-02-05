/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */

import React, { useState, useEffect } from 'react';
import { useStores } from 'contexts/StoreContext';
import { MemberRegistrationStatus } from 'utils/enums/status';
import { getEllipsisFileName } from 'utils/util';
import styles from './DocumentListItem.module.scss';
import RejectionReason from './RejectionReason';

import VisibilityIcon from '@mui/icons-material/Visibility';

import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

const DocumentListItem = (props) => {
    const { item, updateDocStatus, updateRejectionReason } = props;
    const { status, documentType, memberFile } = item;
    const { pendingDocumentReviewStateStore } = useStores();
    const { updateSrcImageDialog, updateIsOpenImageDialog, updateDialogTitle } = pendingDocumentReviewStateStore;

    const [isExpanded, setIsExpanded] = useState(status == MemberRegistrationStatus.REJECTED);
    const [documentStatus, setDocumentStatus] = useState(status);

    const handleChangeDocumentStatus = (event, value) => {
        setDocumentStatus(value);
        updateDocStatus(item.memberDocumentUuid, value);
        if (value == MemberRegistrationStatus.REJECTED) {
            setIsExpanded(true);
        } else {
            updateRejectionReason(item.memberDocumentUuid, null);
            setIsExpanded(false);
        }
    };

    const handleChangeRejectionReason = (event) => {
        let value = event.target.value;
        value = value == '' ? null : value;
        updateRejectionReason(item.memberDocumentUuid, value);
    };

    const handlePreviewImage = async (title) => {
        const url = memberFile?.path;

        if (!url) {
            alert('ไม่พบเอกสาร');
            return;
        }

        const img = new Image();

        img.onload = () => {
            updateSrcImageDialog(url);
            updateDialogTitle(title);
            updateIsOpenImageDialog(true);
        };

        img.onerror = () => {
            alert('ไม่สามารถเปิดดูเอกสารได้');
        };

        img.src = url;
    };

    useEffect(() => {
        setDocumentStatus(status);
    }, [item]);

    return (
        <Stack>
            <Grid container>
                <Grid item sx={{ display: 'flex', alignItems: 'center', overflow: 'hidden', marginRight: 2 }}>
                    <Typography className={styles.textTypography} component="span">
                        {documentType?.name_th ?? '-'}
                    </Typography>
                </Grid>
                <Grid item xs sx={{ display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
                    <Typography className={styles.textTypography} component="span">
                        {getEllipsisFileName(memberFile?.name)}
                    </Typography>
                </Grid>
                <Grid item sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginRight: 2, marginLeft: 2 }}>
                    <Button
                        className={styles.viewDocButton}
                        variant="contained"
                        color="secondary"
                        onClick={() => handlePreviewImage(documentType?.name_th)}
                    >
                        <VisibilityIcon fontSize="small" />
                    </Button>
                </Grid>
                <Grid item>
                    <ToggleButtonGroup color="primary" value={documentStatus} exclusive onChange={handleChangeDocumentStatus}>
                        <ToggleButton
                            className={styles.toggleSwitchButton}
                            value={MemberRegistrationStatus.COMPLETED}
                            sx={{
                                '&.Mui-selected': {
                                    backgroundColor: '#2196f3',
                                    borderColor: '#2196f3',
                                    color: '#fff',
                                    '&:hover': {
                                        backgroundColor: '#2196f3',
                                        borderColor: '#2196f3'
                                    }
                                }
                            }}
                        >
                            อนุมัติ
                        </ToggleButton>
                        <ToggleButton
                            className={styles.toggleSwitchButton}
                            value={MemberRegistrationStatus.REJECTED}
                            sx={{
                                '&.Mui-selected': {
                                    backgroundColor: '#f44336',
                                    borderColor: '#f44336',
                                    color: '#fff',
                                    '&:hover': {
                                        backgroundColor: '#f44336',
                                        borderColor: '#f44336'
                                    }
                                }
                            }}
                        >
                            ปฏิเสธ
                        </ToggleButton>
                    </ToggleButtonGroup>
                </Grid>
            </Grid>
            <RejectionReason item={item} isExpanded={isExpanded} onChange={handleChangeRejectionReason} />
        </Stack>
    );
};

export default DocumentListItem;
