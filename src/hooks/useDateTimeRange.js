import { useState } from 'react';
import dayjs from 'dayjs';

export const useDateTimeRange = (initialStartDate = null, initialEndDate = null) => {
    const getDefaultStartDate = () => {
        const now = dayjs();
        if (now.hour() < 5) {
            return now.subtract(1, 'day').hour(5).minute(0).second(0);
        }
        return now.hour(5).minute(0).second(0);
    };

    const [startDate, setStartDate] = useState(initialStartDate || getDefaultStartDate());
    const [endDate, setEndDate] = useState(initialEndDate || dayjs());

    // ฟังก์ชันรีเซ็ตเป็นค่า default
    const resetToDefault = () => {
        setStartDate(getDefaultStartDate());
        setEndDate(dayjs());
    };

    // ฟังก์ชันตรวจสอบความถูกต้อง
    const isValidRange = () => {
        return startDate && endDate && endDate.isAfter(startDate);
    };

    return {
        startDate,
        setStartDate,
        endDate,
        setEndDate,
        resetToDefault,
        isValidRange
    };
};
