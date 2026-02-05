// formHandlers.js
import { validateNameInput } from './validation';

export const handleChange = (e, formData, setFormData, errors, setErrors, provinceOptions, customerTypeCode = 'MEMBER') => {
    if (e.type === 'ADD_VEHICLE') {
        setFormData((prevState) => ({
            ...prevState,
            vehicles: [
                ...prevState.vehicles,
                {
                    licensePlate: '',
                    province: '',
                    vehicleType: '',
                    vehicleColor: '',
                    files: {}
                }
            ]
        }));

        setErrors((prev) => ({
            ...prev,
            vehicles: [
                ...prev.vehicles,
                {
                    licensePlate: '',
                    province: '',
                    vehicleType: '',
                    vehicleColor: '',
                    files: {}
                }
            ]
        }));
        return;
    }

    const { name, value } = e.target;
    let newValue = value;

    if (name === 'idNumber') {
        // จำกัดความยาวตาม idType
        if (formData.idType === 'thaiId') {
            newValue = value.replace(/\D/g, '').slice(0, 13); // ตัวเลขเท่านั้น, สูงสุด 13 ตัว
        } else {
            newValue = value.replace(/[^A-Za-z0-9]/g, '').slice(0, 20); // ตัวอักษร/เลขเท่านั้น, สูงสุด 20 ตัว
        }

        // Real-time validation
        let newError = '';
        if (formData.idType === 'thaiId') {
            if (newValue && !/^\d{13}$/.test(newValue)) {
                newError = 'บัตรประชาชนต้องเป็นตัวเลข 13 หลัก';
            }
        } else {
            if (newValue && !/^[A-Za-z0-9]{5,20}$/.test(newValue)) {
                newError = 'Passport ต้องเป็นตัวอักษรหรือตัวเลข 5-20 ตัว';
            }
        }

        setErrors((prev) => ({
            ...prev,
            idNumber: newError
        }));
    }

    if (name === 'phoneNumber') {
        let digits = value.replace(/\D/g, '');

        if (formData.countryCode === '66') {
            if (digits.length > 10) digits = digits.slice(0, 10);
            if (digits.length > 6) {
                newValue = `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
            } else if (digits.length > 3) {
                newValue = `${digits.slice(0, 3)}-${digits.slice(3)}`;
            } else {
                newValue = digits;
            }
        } else {
            newValue = digits;
        }
    }

    if (name.startsWith('vehicles[')) {
        const match = name.match(/vehicles\[(\d+)\]\.(.+)/);
        if (match) {
            const index = parseInt(match[1]);
            const field = match[2];

            setFormData((prevState) => {
                const updatedVehicles = [...prevState.vehicles];
                updatedVehicles[index] = {
                    ...updatedVehicles[index],
                    [field]: newValue
                };

                return {
                    ...prevState,
                    vehicles: updatedVehicles
                };
            });

            if (errors?.vehicles?.[index]?.[field]) {
                setErrors((prev) => {
                    const updatedVehicleErrors = [...prev.vehicles];
                    updatedVehicleErrors[index] = {
                        ...updatedVehicleErrors[index],
                        [field]: ''
                    };
                    return {
                        ...prev,
                        vehicles: updatedVehicleErrors
                    };
                });
            }
            return;
        }
    }

    if (name === 'count1' || name === 'count2') {
        newValue = Number(value);
    }

    setFormData((prevState) => {
        let updated = {
            ...prevState,
            [name]: newValue,
            ...(name === 'idType' && { idNumber: '' })
        };

        if (name === 'customerTypeCode') {
            updated = {
                ...updated,
                idNumber: '',
                count1: 1,
                count2: 1
            };
        }

        if (name === 'count1' && updated.count2 > newValue) {
            updated.count2 = newValue;
        }

        if (name === 'count2' && newValue > updated.count1) {
            updated.count2 = updated.count1;
        }

        if (!provinceOptions || provinceOptions.length === 0) {
            return updated;
        }

        if (name === 'province') {
            const selectedProvince = provinceOptions.find((p) => p.value === value);
            updated = {
                ...updated,
                district: '',
                subDistrict: '',
                postalCode: '',
                availableDistricts: selectedProvince?.districts || []
            };
        }

        if (name === 'district') {
            const selectedProvince = provinceOptions.find((p) => p.value === updated.province);
            const selectedDistrict = selectedProvince?.districts?.find((d) => d.value === value);
            updated = {
                ...updated,
                subDistrict: '',
                postalCode: '',
                availableSubDistricts: selectedDistrict?.subDistricts || []
            };
        }

        if (name === 'subDistrict') {
            const selectedProvince = provinceOptions.find((p) => p.value === updated.province);
            const selectedDistrict = selectedProvince?.districts?.find((d) => d.value === updated.district);
            const selectedSub = selectedDistrict?.subDistricts?.find((s) => s.value === value);

            const availableZipCodes = selectedSub?.zipCodes || [];

            updated = {
                ...updated,
                availableSubDistricts: selectedDistrict?.subDistricts || [],
                availableZipCodes,
                postalCode: availableZipCodes.length === 1 ? availableZipCodes[0].zip_code : ''
            };
        }

        if (name === 'workProvince') {
            const selectedProvince = provinceOptions.find((p) => p.value === value);
            updated = {
                ...updated,
                workDistrict: '',
                workSubDistrict: '',
                workPostalCode: '',
                workAvailableDistricts: selectedProvince?.districts || []
            };
        }

        if (name === 'workDistrict') {
            const selectedProvince = provinceOptions.find((p) => p.value === updated.workProvince);
            const selectedDistrict = selectedProvince?.districts?.find((d) => d.value === value);
            updated = {
                ...updated,
                workSubDistrict: '',
                workPostalCode: '',
                workAvailableSubDistricts: selectedDistrict?.subDistricts || []
            };
        }

        if (name === 'workSubDistrict') {
            const selectedProvince = provinceOptions.find((p) => p.value === updated.workProvince);
            const selectedDistrict = selectedProvince?.districts?.find((d) => d.value === updated.workDistrict);
            const selectedSub = selectedDistrict?.subDistricts?.find((s) => s.value === value);

            const workAvailableZipCodes = selectedSub?.zipCodes || [];

            updated = {
                ...updated,
                workAvailableSubDistricts: selectedDistrict?.subDistricts || [],
                workAvailableZipCodes,
                workPostalCode: workAvailableZipCodes.length === 1 ? workAvailableZipCodes[0].zip_code : ''
            };
        }

        return updated;
    });

    if (errors && name in errors) {
        setErrors((prev) => ({ ...prev, [name]: '' }));
    }

    validateNameInput(name, newValue, setErrors, customerTypeCode);

    if (name === 'idType') {
        const newIdNumber = formData.idNumber; // หรือค่าใหม่ถ้ามี
        let newError = '';
        if (value === 'thaiId') {
            if (!/^\d{13}$/.test(newIdNumber)) newError = 'บัตรประชาชนต้องเป็นตัวเลข 13 หลัก';
        } else {
            if (!/^[A-Za-z0-9]{5,20}$/.test(newIdNumber)) newError = 'Passport ต้องเป็นตัวอักษรหรือตัวเลข 5-20 ตัว';
        }

        setErrors((prev) => ({
            ...prev,
            idNumber: newError
        }));
    }

    // Step 4: validation เฉพาะ count2
    if (name === 'count2') {
        if (Number(newValue) > formData.count1) {
            setErrors((prev) => ({
                ...prev,
                count2: 'ช่องที่ 2 ต้องน้อยกว่าหรือเท่ากับช่องที่ 1'
            }));
        } else {
            setErrors((prev) => ({ ...prev, count2: '' }));
        }
    }
};

export const handleFileChange = (e, fileName, setFormData, setErrors) => {
    const file = e.target.files[0];
    if (!file) return;

    if (fileName.startsWith('vehicles[') && fileName.includes('files')) {
        const match = fileName.match(/vehicles\[(\d+)\]\.files\.(.+)/);
        if (match) {
            const index = parseInt(match[1]);
            const fileType = match[2];

            setFormData((prev) => {
                const updatedVehicles = [...prev.vehicles];
                const currentFiles = updatedVehicles[index]?.files || {};

                updatedVehicles[index] = {
                    ...updatedVehicles[index],
                    files: {
                        ...currentFiles,
                        [fileType]: file
                    }
                };
                return {
                    ...prev,
                    vehicles: updatedVehicles
                };
            });

            setErrors((prev) => {
                const updatedVehicleErrors = [...prev.vehicles];
                updatedVehicleErrors[index] = {
                    ...updatedVehicleErrors[index],
                    files: {
                        ...updatedVehicleErrors[index].files,
                        [fileType]: ''
                    }
                };
                return {
                    ...prev,
                    vehicles: updatedVehicleErrors
                };
            });
            return;
        }
    }

    setFormData((prev) => ({ ...prev, [fileName]: file }));
    setErrors((prev) => ({ ...prev, [fileName]: '' }));
};
