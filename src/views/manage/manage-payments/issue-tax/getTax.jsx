import React, { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { AddressFormGetTax } from 'views/components/AddressForm/AddressFormGetTax';
import Box from '@mui/material/Box';
import PropTypes from 'prop-types';

const GetTax = (props) => {
    const { record, provinceOptions, loadingProvinces, addressHook } = props;
    const original = record.original;

    const { getAddressFormForRow, ensureAddressFormForRow, updateAddressFormForRow, validateAddressForm } = addressHook;

    useEffect(() => {
        if (ensureAddressFormForRow && typeof ensureAddressFormForRow === 'function') {
            ensureAddressFormForRow(original.uuid);
        }
    }, [original.uuid, ensureAddressFormForRow]);

    useEffect(() => {
        const addr = getAddressFormForRow(original.uuid);

        if (!addr) return;

        if (!addr.addressForm.invoiceRunning && original.invoice_runnings && original.invoice_runnings.length > 0) {
            const first = original.invoice_runnings[0];
            const defaultUuid = first.item_master.uuid;

            updateAddressFormForRow(original.uuid, {
                addressForm: {
                    ...addr.addressForm,
                    invoiceRunning: defaultUuid
                }
            });
        }
    }, [original, getAddressFormForRow, updateAddressFormForRow]);

    const addressData = getAddressFormForRow(original.uuid);

    if (!addressData) return null;

    return (
        <Box sx={{ display: 'flex', gap: '15px', flexDirection: { xs: 'column', sm: 'row' }, mb: 0 }}>
            <AddressFormGetTax
                row={original}
                addressData={addressData}
                onUpdateAddress={updateAddressFormForRow}
                validateAddressForm={validateAddressForm}
                provinceOptions={provinceOptions}
                loadingProvinces={loadingProvinces}
            />
        </Box>
    );
};

export default observer(GetTax);

GetTax.propTypes = {
    record: PropTypes.shape({
        original: PropTypes.shape({
            uuid: PropTypes.string.isRequired,
            invoice_runnings: PropTypes.array,
            order: PropTypes.object
        }).isRequired
    }).isRequired,

    provinceOptions: PropTypes.arrayOf(
        PropTypes.shape({
            label: PropTypes.string.isRequired,
            value: PropTypes.string.isRequired,
            districts: PropTypes.arrayOf(
                PropTypes.shape({
                    label: PropTypes.string.isRequired,
                    value: PropTypes.string.isRequired,
                    subDistricts: PropTypes.arrayOf(
                        PropTypes.shape({
                            label: PropTypes.string.isRequired,
                            value: PropTypes.string.isRequired,
                            zipCodes: PropTypes.arrayOf(
                                PropTypes.shape({
                                    uuid: PropTypes.string,
                                    zip_code: PropTypes.string
                                })
                            )
                        })
                    )
                })
            )
        })
    ).isRequired,

    loadingProvinces: PropTypes.bool.isRequired,

    addressHook: PropTypes.shape({
        getAddressFormForRow: PropTypes.func.isRequired,
        ensureAddressFormForRow: PropTypes.func.isRequired,
        updateAddressFormForRow: PropTypes.func.isRequired,
        validateAddressForm: PropTypes.func.isRequired
    }).isRequired
};
