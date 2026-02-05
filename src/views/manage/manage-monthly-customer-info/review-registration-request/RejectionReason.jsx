/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React from 'react';

import AccordionDetails from '@mui/material/AccordionDetails';
import Accordion from '@mui/material/Accordion';
import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import AccordionSummary from '@mui/material/AccordionSummary';
import { useStores } from 'contexts/StoreContext';
import { toJS } from 'mobx';

const RejectionReason = (props) => {
    const { item, isExpanded, onChange } = props;
    const { rejectionReasonUuid } = item;
    const { rejectionReasonStateStore } = useStores();
    const { rejectionReasonList } = rejectionReasonStateStore;

    return (
        <Accordion
            expanded={isExpanded}
            sx={{
                boxShadow: 'none',
                border: 'none',
                '&.Mui-expanded': {
                    margin: 0
                },
                '&::before': {
                    display: 'none'
                }
            }}
        >
            <AccordionSummary
                sx={{
                    display: 'none'
                }}
            />
            {isExpanded ? (
                <AccordionDetails
                    sx={{
                        padding: 0
                    }}
                >
                    <FormControl sx={{ minWidth: 120 }}>
                        <Select
                            value={rejectionReasonUuid == null ? '' : rejectionReasonUuid}
                            onChange={onChange}
                            sx={{
                                padding: 0,
                                '.MuiSelect-select': {
                                    padding: '8px 16px'
                                }
                            }}
                            displayEmpty
                            inputProps={{ 'aria-label': 'Without label' }}
                        >
                            {rejectionReasonList.map((reject_item, index) => {
                                if (reject_item == null) {
                                    return (
                                        <MenuItem key={''} value={''}>
                                            -
                                        </MenuItem>
                                    );
                                }
                                return (
                                    <MenuItem key={reject_item.uuid} value={reject_item.uuid}>
                                        {reject_item.reason_th}
                                    </MenuItem>
                                );
                            })}
                        </Select>
                    </FormControl>
                </AccordionDetails>
            ) : (
                <></>
            )}
        </Accordion>
    );
};

export default RejectionReason;
