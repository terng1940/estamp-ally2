export const validateForm = (formData, documentRequirements = {}) => {
    let valid = true;

    // เริ่มต้นด้วย initialErrors structure
    let errors = {
        idNumber: '',
        thaiName: '',
        thaisurName: '',
        englishName: '',
        englishsurName: '',
        phoneNumber: '',
        countryCode: '',
        vehicles:
            formData.vehicles?.map(() => ({
                licensePlate: '',
                province: '',
                vehicleType: '',
                vehicleColor: '',
                files: {}
            })) || [],
        addressNo: '',
        province: '',
        district: '',
        subDistrict: '',
        postalCode: '',
        taxId: '',
        companyName: '',
        workProvince: '',
        workDistrict: '',
        workSubDistrict: '',
        workPostalCode: '',
        workHouseNo: ''
    };

    const isMember = formData.customerTypeCode === 'MEMBER';

    const workFields = [
        formData.taxId,
        formData.companyName,
        formData.workHouseNo,
        formData.workBuilding,
        formData.workAlley,
        formData.workRoad,
        formData.workProvince,
        formData.workDistrict,
        formData.workSubDistrict,
        formData.workPostalCode
    ];

    const isWorkAddressRequired = workFields.some((v) => v?.trim?.() !== '');

    // ✅ บัตรประชาชน / พาสปอร์ต
    if (!formData.idNumber?.trim()) {
        errors.idNumber = 'กรุณากรอกเลขบัตรประชาชนหรือหนังสือเดินทาง';
        valid = false;
    } else if (formData.idType === 'thaiId') {
        if (!/^\d{13}$/.test(formData.idNumber)) {
            errors.idNumber = 'บัตรประชาชนต้องเป็นตัวเลข 13 หลัก';
            valid = false;
        }
    } else {
        if (!/^[A-Za-z0-9]{5,20}$/.test(formData.idNumber)) {
            errors.idNumber = 'Passport ต้องเป็นตัวอักษรหรือตัวเลข 5-20 ตัว';
            valid = false;
        }
    }

    // ✅ ชื่อไทย
    if (!formData.thaiName?.trim()) {
        errors.thaiName = 'กรุณากรอกชื่อ (ไทย)';
        valid = false;
    } else {
        const thaiNameRegex = isMember ? /^[ก-๏\s]+$/ : /^[ก-๏0-9\s]+$/; // ถ้าไม่ใช่ MEMBER ให้มีเลขได้
        if (!thaiNameRegex.test(formData.thaiName)) {
            errors.thaiName = isMember ? 'ชื่อ (ไทย) ต้องเป็นภาษาไทยเท่านั้น' : 'ชื่อ (ไทย) ต้องเป็นภาษาไทยหรือตัวเลขเท่านั้น';
            valid = false;
        }
    }

    // ✅ นามสกุลไทย
    if (!formData.thaisurName?.trim()) {
        errors.thaisurName = 'กรุณากรอกนามสกุล (ไทย)';
        valid = false;
    } else {
        const thaiSurnameRegex = isMember ? /^[ก-๏\s]+$/ : /^[ก-๏0-9\s]+$/;
        if (!thaiSurnameRegex.test(formData.thaisurName)) {
            errors.thaisurName = isMember ? 'นามสกุล (ไทย) ต้องเป็นภาษาไทยเท่านั้น' : 'นามสกุล (ไทย) ต้องเป็นภาษาไทยหรือตัวเลขเท่านั้น';
            valid = false;
        }
    }

    // ✅ ชื่ออังกฤษ (optional)
    if (formData.englishName?.trim()) {
        const englishRegex = isMember ? /^[A-Za-z\s]+$/ : /^[A-Za-z0-9\s]+$/;
        if (!englishRegex.test(formData.englishName)) {
            errors.englishName = isMember
                ? 'ชื่อ (อังกฤษ) ต้องเป็นภาษาอังกฤษเท่านั้น'
                : 'ชื่อ (อังกฤษ) ต้องเป็นภาษาอังกฤษหรือตัวเลขเท่านั้น';
            valid = false;
        }
    }

    // ✅ นามสกุลอังกฤษ (optional)
    if (formData.englishsurName?.trim()) {
        const englishSurnameRegex = isMember ? /^[A-Za-z\s]+$/ : /^[A-Za-z0-9\s]+$/;
        if (!englishSurnameRegex.test(formData.englishsurName)) {
            errors.englishsurName = isMember
                ? 'นามสกุล (อังกฤษ) ต้องเป็นภาษาอังกฤษเท่านั้น'
                : 'นามสกุล (อังกฤษ) ต้องเป็นภาษาอังกฤษหรือตัวเลขเท่านั้น';
            valid = false;
        }
    }

    // ✅ เบอร์โทร
    if (!formData.phoneNumber?.trim()) {
        errors.phoneNumber = 'กรุณากรอกหมายเลขโทรศัพท์';
        valid = false;
    }

    if (!formData.countryCode) {
        errors.countryCode = 'กรุณาเลือกรหัสประเทศ';
        valid = false;
    }

    // ✅ Vehicle Validation
    formData.vehicles?.forEach((vehicle, index) => {
        if (!vehicle.licensePlate?.trim()) {
            errors.vehicles[index].licensePlate = 'กรุณากรอกป้ายทะเบียน';
            valid = false;
        }
        if (!vehicle.province) {
            errors.vehicles[index].province = 'กรุณาเลือกจังหวัด';
            valid = false;
        }
        if (!vehicle.vehicleType) {
            errors.vehicles[index].vehicleType = 'กรุณาเลือกประเภทรถ';
            valid = false;
        }
        if (!vehicle.vehicleColor?.trim()) {
            errors.vehicles[index].vehicleColor = 'กรุณากรอกสีรถ';
            valid = false;
        }

        const customerType = formData.customerTypeCode || 'MEMBER';
        const docs = documentRequirements[customerType] || [];

        for (const doc of docs) {
            if (doc.required && !vehicle.files?.[doc.key]) {
                if (!errors.vehicles[index].files) {
                    errors.vehicles[index].files = {};
                }
                errors.vehicles[index].files[doc.key] = `กรุณาอัพโหลด${doc.label}`;
                valid = false;
            }
        }
    });

    // ✅ Address Validation
    if (!formData.addressNo?.trim()) {
        errors.addressNo = 'กรุณากรอกเลขที่';
        valid = false;
    }

    if (!formData.province) {
        errors.province = 'กรุณาเลือกจังหวัด';
        valid = false;
    }

    if (!formData.district) {
        errors.district = 'กรุณาเลือกอำเภอ/เขต';
        valid = false;
    }

    if (!formData.subDistrict) {
        errors.subDistrict = 'กรุณาเลือกแขวง/ตำบล';
        valid = false;
    }

    if (!formData.postalCode?.trim()) {
        errors.postalCode = 'กรุณากรอกรหัสไปรษณีย์';
        valid = false;
    }

    if (isWorkAddressRequired) {
        if (!formData.companyName?.trim()) {
            errors.companyName = 'กรุณากรอกชื่อบริษัท';
            valid = false;
        }

        if (!formData.workHouseNo?.trim()) {
            errors.workHouseNo = 'กรุณากรอกเลขที่';
            valid = false;
        }
        if (!formData.workProvince) {
            errors.workProvince = 'กรุณาเลือกจังหวัด';
            valid = false;
        }
        if (!formData.workDistrict) {
            errors.workDistrict = 'กรุณาเลือกอำเภอ/เขต';
            valid = false;
        }
        if (!formData.workSubDistrict) {
            errors.workSubDistrict = 'กรุณาเลือกแขวง/ตำบล';
            valid = false;
        }
        if (!formData.workPostalCode?.trim()) {
            errors.workPostalCode = 'กรุณากรอกรหัสไปรษณีย์';
            valid = false;
        }
    }

    return { valid, errors };
};

export const validateNameInput = (name, value, setErrors, customerTypeCode = 'MEMBER') => {
    const isMember = customerTypeCode === 'MEMBER';

    const thaiRegex = isMember ? /^[ก-๏\s]*$/ : /^[ก-๏0-9\s]*$/;
    const engRegex = isMember ? /^[A-Za-z\s]*$/ : /^[A-Za-z0-9\s]*$/;

    if (name === 'thaiName' && value && !thaiRegex.test(value)) {
        setErrors((prev) => ({
            ...prev,
            thaiName: isMember ? 'ต้องเป็นภาษาไทยเท่านั้น' : 'ต้องเป็นภาษาไทยหรือตัวเลขเท่านั้น'
        }));
    }

    if (name === 'thaisurName' && value && !thaiRegex.test(value)) {
        setErrors((prev) => ({
            ...prev,
            thaisurName: isMember ? 'ต้องเป็นภาษาไทยเท่านั้น' : 'ต้องเป็นภาษาไทยหรือตัวเลขเท่านั้น'
        }));
    }

    if (name === 'englishName' && value && !engRegex.test(value)) {
        setErrors((prev) => ({
            ...prev,
            englishName: isMember ? 'ต้องเป็นภาษาอังกฤษเท่านั้น' : 'ต้องเป็นภาษาอังกฤษหรือตัวเลขเท่านั้น'
        }));
    }

    if (name === 'englishsurName' && value && !engRegex.test(value)) {
        setErrors((prev) => ({
            ...prev,
            englishsurName: isMember ? 'ต้องเป็นภาษาอังกฤษเท่านั้น' : 'ต้องเป็นภาษาอังกฤษหรือตัวเลขเท่านั้น'
        }));
    }
};
