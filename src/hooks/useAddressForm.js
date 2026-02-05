import { useState, useCallback } from 'react';

export const useAddressForms = () => {
    const [addressForms, setAddressForms] = useState({});

    const createDefaultForm = useCallback(() => ({
        addressForm: {
            customerTypeCode: 'INDIVIDUAL',
            invoiceRunning: '',
            nameTH: '',
            surnameTH: '',
            taxId: '',
            email: '',
            address_no: '',
            village: '',
            villageNo: null,
            alley: '',
            street: '',
            sub_district: '',
            district: '',
            province: '',
            zip_code: ''
        },
        selectedProvince: null,
        selectedDistrict: null,
        selectedSubDistrict: null,
        zipCode: '',
        errors: {}
    }), []);

    // Pure getter: ไม่ setState ขณะ render
    const getAddressFormForRow = useCallback(
        (rowUuid) => {
            return addressForms[rowUuid] || null;
        },
        [addressForms]
    );

    // ensure: สร้าง state แบบปลอดภัย โดยเรียกจาก useEffect (หรือ handler) เท่านั้น
    const ensureAddressFormForRow = useCallback((rowUuid) => {
        setAddressForms((prev) => {
            if (prev[rowUuid]) return prev;
            return {
                ...prev,
                [rowUuid]: createDefaultForm()
            };
        });
    }, [createDefaultForm]);

    const updateAddressFormForRow = useCallback((rowUuid, updates) => {
        setAddressForms((prev) => ({
            ...prev,
            [rowUuid]: {
                ...prev[rowUuid],
                ...updates
            }
        }));
    }, []);

    const validateAddressForm = useCallback(
        (rowUuid) => {
            const rowData = addressForms[rowUuid];
            if (!rowData) return { isValid: false, errors: {} };

            const { addressForm, selectedProvince, selectedDistrict, selectedSubDistrict, zipCode } = rowData;

            const errors = {};
            let isValid = true;

            // required
            if (!addressForm?.address_no?.trim()) {
                errors.address_no = 'กรุณากรอกข้อมูล';
                isValid = false;
            }
            if (!selectedProvince) {
                errors.province = 'กรุณาเลือกจังหวัด';
                isValid = false;
            }
            if (!selectedDistrict) {
                errors.district = 'กรุณาเลือกอำเภอ/เขต';
                isValid = false;
            }
            if (!selectedSubDistrict) {
                errors.subDistrict = 'กรุณาเลือกแขวง/ตำบล';
                isValid = false;
            }
            if (!zipCode) {
                errors.zipCode = 'กรุณากรอกรหัสไปรษณีย์';
                isValid = false;
            }

            return { isValid, errors };
        },
        [addressForms]
    );

    return {
        addressForms,
        getAddressFormForRow,
        ensureAddressFormForRow,
        updateAddressFormForRow,
        validateAddressForm
    };
};

export default useAddressForms;
