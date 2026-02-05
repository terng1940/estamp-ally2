import React from 'react';
import { useStores } from 'contexts/StoreContext';
import { observer } from 'mobx-react-lite';

import RegistrationRequestListItem from './RegistrationRequestListItem';
import Box from '@mui/material/Box';

import Divider from '@mui/material/Divider';
import ListEmpty from 'views/components/empty/ListEmpty';

const RegistrationRequestList = (props) => {
    const { pendingDocumentReviewApiStore, pendingDocumentReviewStateStore } = useStores();
    const { isLoading } = pendingDocumentReviewApiStore;
    const { documentReviewList } = pendingDocumentReviewStateStore;

    if (!isLoading && (documentReviewList.length == 0 || documentReviewList == null)) {
        return (
            <Box
                sx={{
                    '& .MuiCardMedia-img': {
                        padding: { xs: '0%', md: '6%' },
                        width: { xs: '100%', sm: '100%', md: 'auto' },
                        height: { xs: 'auto', sm: 'auto', md: '100%' }
                    }
                }}
            >
                <ListEmpty />
            </Box>
        );
    }

    return (
        <>
            {documentReviewList.map((item, index) => (
                <React.Fragment key={item.uuid}>
                    <RegistrationRequestListItem item={item} {...props} />
                    {index < documentReviewList.length - 1 && <Divider />}
                </React.Fragment>
            ))}
        </>
    );
};

export default observer(RegistrationRequestList);
