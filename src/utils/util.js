import { MemberRegistrationStatus } from 'utils/enums/status';
import { ButtonMonthlyMemberTypes } from 'utils/enums/types';
import dayjs from 'dayjs';

export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const isExpireOrNearExpire = (expiresDate) => {
    if (!expiresDate) return false;

    const now = dayjs();
    const expiry = dayjs(expiresDate).endOf('day');

    const withinNext7Days = expiry.isAfter(now) && expiry.isSameOrBefore(now.add(7, 'day').endOf('day'));

    const within7DaysAfter = now.isSameOrAfter(expiry) && now.isSameOrBefore(expiry.add(7, 'day').endOf('day'));

    return withinNext7Days || within7DaysAfter;
};

export const formatDateV1 = (d) => (dayjs.isDayjs(d) && d.isValid() ? d.format('YYYY-MM-DD') : undefined);

export const getEllipsisFileName = (filename, maxLength = 30) => {
    if (filename.length <= maxLength) return filename;
    const dotIndex = filename.lastIndexOf('.');
    const ext = dotIndex !== -1 ? filename.slice(dotIndex) : '';
    const name = filename.slice(0, dotIndex);
    const prefix = name.slice(0, maxLength - ext.length - 3);
    return `${prefix}...${ext}`;
};

export const getFontColor = (color) => {
    if (color == 'GREY') {
        return '#878D96';
    } else if (color == 'GREEN') {
        return '#198038';
    } else if (color == 'RED') {
        return '#f44336';
    } else if (color == 'YELLOW') {
        return '#B28600';
    } else {
        return '#000000';
    }
};

export const getMemberRegistrationStatus = (status) => {
    if (status == MemberRegistrationStatus.PENDING_DOCUMENT_REVIEW) {
        return { color: 'GREY', label: 'อยู่ระหว่างตรวจสอบเอกสาร' };
    } else if (status == MemberRegistrationStatus.PENDING_QUEUE) {
        return { color: 'GREY', label: 'อยู่ระหว่างรอคิว' };
    } else if (status == MemberRegistrationStatus.REJECTED) {
        return { color: 'RED', label: 'ปฏิเสธ' };
    } else if (status == MemberRegistrationStatus.WAITING_PAYMENT) {
        return { color: 'YELLOW', label: 'รอชำระเงิน' };
    } else if (status == MemberRegistrationStatus.COMPLETED) {
        return { color: 'GREEN', label: 'พร้อมใช้งาน' };
    } else if (status == MemberRegistrationStatus.PAYMENT_EXPIRED) {
        return { color: 'RED', label: 'ชำระเงินไม่สำเร็จ' };
    } else if (status == MemberRegistrationStatus.DEACTIVATED) {
        return { color: 'RED', label: 'ถูกยกเลิกการใช้งาน' };
    }
    return null;
};

export const getButtonMonthlyMemberTypes = (types) => {
    if (types == ButtonMonthlyMemberTypes.MAKE_PAYMENT) {
        return { color: 'GREY', label: '' };
    } else if (types == ButtonMonthlyMemberTypes.RENEW_WITHIN) {
        return { color: 'RED', label: '' };
    }
    return null;
};
