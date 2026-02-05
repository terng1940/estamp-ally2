import React from 'react';

import imageEmpty from 'assets/images/maintenance/empty-dark.svg';

import Box from '@mui/material/Box';
import CardMedia from '@mui/material/CardMedia';

const ListEmpty = () => {
    return (
        <Box
            sx={{
                height: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
            }}
        >
            <CardMedia component="img" image={imageEmpty} title="Empty image" sx={{ width: '30%', height: '30%' }} />
        </Box>
    );
};

export default ListEmpty;
