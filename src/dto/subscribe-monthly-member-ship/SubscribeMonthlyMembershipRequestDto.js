// SubscribeMonthlyMembershipRequestDto.js
export class SubscribeMonthlyMembershipRequestDto {
    constructor(formData, parkUuid, uploadedFiles, provinceOptions, brandOptions, documentRequirements, vehicleTypes) {
        this.park_uuid = parkUuid;
        this.customer_type_code = formData.customerTypeCode;
        this.regis_vehicle_limit = formData.count1;
        this.conc_vehicle_limit = formData.count2;

        // Address Home
        this.address_home = {
            address_no: formData.addressNo || '',
            village: formData.village || null,
            village_no: formData.villageNo || null,
            alley: formData.alley || null,
            street: formData.road || null,
            sub_district: this.getSubDistrictName(formData.subDistrict, provinceOptions) || '',
            district: this.getDistrictName(formData.district, provinceOptions) || '',
            province: this.getProvinceName(formData.province, provinceOptions) || '',
            zip_code: formData.postalCode || ''
        };

        // Address Work
        this.address_work = formData.workHouseNo
            ? {
                  tax_id: formData.taxId || '',
                  company_name: formData.companyName || '',
                  village: formData.workBuilding || null,
                  village_no: formData.workHouseNo || '',
                  alley: formData.workAlley || null,
                  street: formData.workRoad || null,
                  sub_district: this.getSubDistrictName(formData.workSubDistrict, provinceOptions) || '',
                  district: this.getDistrictName(formData.workDistrict, provinceOptions) || '',
                  province: this.getProvinceName(formData.workProvince, provinceOptions) || '',
                  zip_code: formData.workPostalCode || ''
              }
            : null;


        this.member_registration_detail = {
            vcard_id: null,
            card_id: formData.idNumber || '',
            vcard_type: formData.idType || '',
            country_code: formData.countryCode || '66',
            mobile: formData.phoneNumber?.replace(/\D/g, '') || '',
            first_name: formData.thaiName || '',
            last_name: formData.thaisurName || ''
        };

        // Vehicles
        this.vehicles = formData.vehicles.map((vehicle, index) => {
            const safeBrandOptions = Array.isArray(brandOptions) ? brandOptions : [];
            const safeProvinceOptions = Array.isArray(provinceOptions) ? provinceOptions : [];
            const safeVehicleTypes = Array.isArray(vehicleTypes) ? vehicleTypes : [];
            const safeDocRequirements =
                documentRequirements && documentRequirements[formData.customerTypeCode]
                    ? documentRequirements[formData.customerTypeCode]
                    : [];
            const selectedBrand = safeBrandOptions.find(
                (brand) => brand.uuid === vehicle.vehicleType || brand.value === vehicle.vehicleType
            );

            let finalBrand = selectedBrand;

            if (!finalBrand && vehicle.vehicleType) {
                finalBrand = safeBrandOptions.find((brand) => brand.code === vehicle.vehicleType);
            }

            if (!finalBrand) {
                finalBrand = { uuid: '', label: '' };
            }
            const vehicleType = safeVehicleTypes.length > 0 ? safeVehicleTypes[0] : null;

            const documents = safeDocRequirements
                .map((doc) => ({
                    document_type_uuid: doc.uuid || '',
                    member_file_uuid: uploadedFiles[`vehicle_${index}_${doc.key}`] || null
                }))
                .filter((doc) => doc.document_type_uuid);

            return {
                vehicle_type_uuid: vehicleType?.uuid,
                brand_uuid: finalBrand.uuid || vehicle.vehicleType || '',
                plate_number: vehicle.licensePlate || '',
                plate_province: this.getProvinceName(vehicle.province, safeProvinceOptions) || '',
                car_brand: finalBrand.label || '', // ← ใช้ label
                car_color: vehicle.vehicleColor || '',
                documents: documents
            };
        });
    }

    getProvinceName(provinceUuid, provinceOptions) {
        if (!provinceUuid || !provinceOptions) return '';
        const province = provinceOptions.find((p) => p.value === provinceUuid);
        return province?.label || '';
    }

    getDistrictName(districtUuid, provinceOptions) {
        if (!districtUuid || !provinceOptions) return '';
        for (const province of provinceOptions) {
            const district = province.districts?.find((d) => d.value === districtUuid);
            if (district) return district.label;
        }
        return '';
    }

    getSubDistrictName(subDistrictUuid, provinceOptions) {
        if (!subDistrictUuid || !provinceOptions) return '';
        for (const province of provinceOptions) {
            for (const district of province.districts || []) {
                const subDistrict = district.subDistricts?.find((s) => s.value === subDistrictUuid);
                if (subDistrict) return subDistrict.label;
            }
        }
        return '';
    }

    toJSON() {
        return {
            park_uuid: this.park_uuid,
            customer_type_code: this.customer_type_code,
            regis_vehicle_limit: this.regis_vehicle_limit,
            conc_vehicle_limit: this.conc_vehicle_limit,
            address_home: this.address_home,
            address_work: this.address_work,
            member_registration_detail: this.member_registration_detail,
            vehicles: this.vehicles
        };
    }
}
