export const initialFormData = {
    // Personal Information
    customerTypeCode: 'MEMBER',
    count1: 1,
    count2: 1,
    idType: 'thaiId',
    idNumber: '',
    thaiName: '',
    thaisurName: '',
    englishName: '',
    englishsurName: '',
    phoneNumber: '',
    countryCode: '66',

    vehicles: [
        {
            licensePlate: '',
            province: '',
            vehicleType: '',
            vehicleColor: '',
            files: {} // ✅ ต้องมี files object ว่าง
        }
    ],

    // Address
    addressNo: '',
    village: '',
    villageNo: '',
    alley: '',
    road: '',
    province: '',
    district: '',
    subDistrict: '',
    postalCode: '',

    // Work Address
    taxId: '',
    companyName: '',
    workHouseNo: '',
    workBuilding: '',
    workAlley: '',
    workRoad: '',
    workProvince: '',
    workDistrict: '',
    workSubDistrict: '',
    workPostalCode: '',

    availableDistricts: [],
    availableSubDistricts: [],
    workAvailableDistricts: [],
    workAvailableSubDistricts: []
};

export const initialErrors = {
    idNumber: '',
    thaiName: '',
    thaisurName: '',
    englishName: '',
    englishsurName: '',
    phoneNumber: '',
    countryCode: '',
    vehicles: [
        {
            licensePlate: '',
            province: '',
            vehicleType: '',
            vehicleColor: '',
            files: {
                idCard: '',
                vehicleReg: ''
            }
        }
    ],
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
