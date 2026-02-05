/* eslint-disable react/prop-types */
import React from 'react';
import styles from './RegistrationDetail.module.scss';

import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

const RegistrationDetail = (props) => {
    const { item } = props;
    const member_regis_detail = item?.member_registration_detail;

    let nameTh = null;
    let nameEn = null;
    let addressHome = null;
    let addressWork = null;
    if (member_regis_detail?.first_name_th != null || member_regis_detail?.last_name_th != null) {
        nameTh = member_regis_detail?.first_name_th + ' ' + member_regis_detail?.last_name_th;
    }
    if (member_regis_detail?.first_name_en != null || member_regis_detail?.last_name_en != null) {
        nameEn = member_regis_detail?.first_name_en + ' ' + member_regis_detail?.last_name_en;
    }
    if (member_regis_detail?.addresses_home != null) {
        const addHome = member_regis_detail?.addresses_home;
        const addressNo = addHome?.address_no;
        const village = addHome?.village;
        const alley = addHome?.alley;
        const street = addHome?.street;
        const subDistrict = addHome?.sub_district;
        const district = addHome?.district;
        const province = addHome?.province;
        const zipCode = addHome?.zip_code;
        addressHome = `เลขที่ ${addressNo ?? ''} ${village ? `หมู่บ้าน ${village}` : ''} ${alley ? `ซอย${alley}` : ''} ${street ? `ถนน ${street}` : ''} ต.${subDistrict ?? ''} อ.${district ?? ''} จ.${province ?? ''}  ${zipCode ?? ''}`;
    }
    if (member_regis_detail?.addresses_work != null) {
        const addWork = member_regis_detail?.addresses_work;
        const companyName = addWork?.company_name;
        const addressNo = addWork?.address_no;
        const village = addWork?.village;
        const alley = addWork?.alley;
        const street = addWork?.street;
        const subDistrict = addWork?.sub_district;
        const district = addWork?.district;
        const province = addWork?.province;
        const zipCode = addWork?.zip_code;
        addressWork = `${companyName ?? ''} เลขที่ ${addressNo ?? ''} ${village ? `หมู่บ้าน ${village}` : ''} ${alley ? `ซอย${alley}` : ''} ${street ? `ถนน ${street}` : ''} ต.${subDistrict ?? ''} อ.${district ?? ''} จ.${province ?? ''}  ${zipCode ?? ''}`;
    }
    return (
        <Stack spacing={2}>
            <Grid container sx={{ paddingRight: 3 }} flexWrap="nowrap">
                <Grid item xs={3}>
                    <Typography className={styles.textTypography} component="span">
                        เลขบัตรประชาชน/พาสปอร์ต
                    </Typography>
                </Grid>
                <Grid item xs={3}>
                    <Typography className={styles.textTypography} component="span">
                        {member_regis_detail?.card_id ?? '-'}
                    </Typography>
                </Grid>
                <Grid item xs={1}>
                    <Typography className={styles.textTypography} component="span">
                        ที่อยู่
                    </Typography>
                </Grid>
                <Grid item xs={5}>
                    <Typography className={styles.textTypography} component="span">
                        {addressHome ?? '-'}
                    </Typography>
                </Grid>
            </Grid>
            <Grid container sx={{ paddingRight: 3 }} flexWrap="nowrap">
                <Grid item xs={3}>
                    <Typography className={styles.textTypography} component="span">
                        ชื่อ-สกุล (TH)
                    </Typography>
                </Grid>
                <Grid item xs={3}>
                    <Typography className={styles.textTypography} component="span">
                        {nameTh ?? '-'}
                    </Typography>
                </Grid>
                <Grid item xs={1}>
                    <Typography className={styles.textTypography} component="span">
                        ที่อยู่ที่ทำงาน
                    </Typography>
                </Grid>
                <Grid item xs={5}>
                    <Typography className={styles.textTypography} component="span">
                        {addressWork ?? '-'}
                    </Typography>
                </Grid>
            </Grid>
            <Grid container sx={{ paddingRight: 3 }} flexWrap="nowrap">
                <Grid item xs={3}>
                    <Typography className={styles.textTypography} component="span">
                        ชื่อ-สกุล (EN)
                    </Typography>
                </Grid>
                <Grid item xs={3}>
                    <Typography className={styles.textTypography} component="span">
                        {nameEn ?? '-'}
                    </Typography>
                </Grid>
                <Grid item xs={1}>
                    <Typography className={styles.textTypography} component="span">
                        เบอร์โทร
                    </Typography>
                </Grid>
                <Grid item xs={5}>
                    <Typography className={styles.textTypography} component="span">
                        {member_regis_detail?.mobile ?? '-'}
                    </Typography>
                </Grid>
            </Grid>
        </Stack>
    );
};

export default RegistrationDetail;
