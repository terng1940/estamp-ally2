// material-ui
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

// project imports
import AuthWrapper1 from '../AuthWrapper1';
import AuthCardWrapper from '../AuthCardWrapper';
import AuthLogin from '../auth-forms/AuthLogin';
import BackgroundPattern1 from 'ui-component/cards/BackgroundPattern1';
import AuthSlider from 'ui-component/cards/AuthSlider';

// assets
import AuthBlueCard from 'assets/images/auth/auth-blue-card.svg';
import AuthPurpleCard from 'assets/images/auth/auth-purple-card.svg';
import LoginFailedDialog from 'views/components/dialog/LoginFailedDialog';
import { observer } from 'mobx-react-lite';
import { useStores } from 'contexts/StoreContext';
import LockoutDialog from 'views/components/dialog/LockoutDialog';
import logo from '../../../../assets/images/mrt_th.png';
import { display } from '@mui/system';

// carousel items
const items = [
    {
        title: 'Components Based Design System',
        description: 'Powerful and easy to use multipurpose theme'
    },
    {
        title: 'Components Based Design System',
        description: 'Powerful and easy to use multipurpose theme'
    },
    {
        title: 'Components Based Design System',
        description: 'Powerful and easy to use multipurpose theme'
    }
];

// ================================|| AUTH1 - LOGIN ||================================ //

const Login = () => {
    const downMD = useMediaQuery((theme) => theme.breakpoints.down('md'));
    const { loginStateStore } = useStores();

    const closeLoginFailedDialog = () => {
        loginStateStore.updateIsOpenLoginFailedDialog(false);
    };

    const closeLockoutDialog = () => {
        loginStateStore.updateIsOpenLockoutDialog(false);
    };

    return (
        <AuthWrapper1>
            <Grid container justifyContent="space-between" alignItems="center" sx={{ minHeight: '100vh' }}>
                <Grid item container justifyContent="center" md={6} lg={7} sx={{ my: 3 }}>
                    <AuthCardWrapper>
                        <Grid container spacing={2} justifyContent="center">
                            <Grid item xs={12}>
                                <Grid
                                    container
                                    direction={{ xs: 'column-reverse', md: 'row' }}
                                    alignItems={{ xs: 'center', md: 'inherit' }}
                                    justifyContent={{ xs: 'center', md: 'space-between' }}
                                >
                                    <Grid item>
                                        <Stack
                                            justifyContent={{ xs: 'center', md: 'flex-start' }}
                                            textAlign={{ xs: 'center', md: 'inherit' }}
                                        >
                                            <Typography color="secondary.main" gutterBottom variant={downMD ? 'h3' : 'h2'}>
                                                เข้าสู่ระบบ
                                            </Typography>
                                            <Typography color="textPrimary" gutterBottom variant="h4">
                                                ลงชื่อเข้าใช้บัญชีของคุณเพื่อเริ่มต้นใช้งาน
                                            </Typography>
                                        </Stack>
                                    </Grid>
                                </Grid>
                            </Grid>
                            <Grid item xs={12}>
                                <AuthLogin loginProp={1} />
                            </Grid>
                        </Grid>
                    </AuthCardWrapper>
                </Grid>
                <Grid item md={6} lg={5} sx={{ position: 'relative', alignSelf: 'stretch', display: { xs: 'none', md: 'block' } }}>
                    <BackgroundPattern1>
                        <Grid item container alignItems="flex-end" justifyContent="center" spacing={3}>
                            <Grid item xs={12}>
                                <span />
                                <Box
                                    sx={{
                                        '&:after': {
                                            content: '""',
                                            position: 'absolute',
                                            top: '32%',
                                            left: '0%',
                                            width: '100%',
                                            backgroundSize: 500,
                                            height: 280,
                                            backgroundImage: `url(${logo})`,
                                            backgroundRepeat: 'no-repeat',
                                            backgroundPosition: 'center',
                                            animation: '15s wings ease-in-out infinite'
                                        },
                                        '&:before': {
                                            content: '""',
                                            position: 'absolute',
                                            top: '23%',
                                            left: '37%',
                                            width: 243,
                                            height: 210,
                                            backgroundSize: 380,
                                            backgroundRepeat: 'no-repeat',
                                            backgroundPosition: 'center',
                                            animation: '15s wings ease-in-out infinite',
                                            animationDelay: '1s'
                                        }
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <Grid item container justifyContent="center" sx={{ pb: 8 }}>
                                    <Grid item xs={10} lg={8} sx={{ '& .slick-list': { pb: 2 } }}>
                                        <p style={{ display: 'flex', justifyContent: 'center', fontSize: '25px', fontWeight: 'bold' }}>
                                            การรถไฟฟ้าขนส่งมวลชนแห่งประเทศไทย
                                        </p>
                                        <p style={{ display: 'flex', justifyContent: 'center', fontSize: '18px' }}>
                                            Mass Rapid Transit Authority of Thailand
                                        </p>
                                        {/* <AuthSlider items={items} /> */}
                                    </Grid>
                                </Grid>
                            </Grid>
                        </Grid>
                    </BackgroundPattern1>
                </Grid>
            </Grid>
            <LoginFailedDialog
                isOpen={loginStateStore.isOpenLoginFailedDialog}
                content={loginStateStore.contentLoginFailedDialog}
                onClose={closeLoginFailedDialog}
            />
            <LockoutDialog
                isOpen={loginStateStore.isOpenLockoutDialog}
                content={loginStateStore.contentLockoutDialog}
                onClose={closeLockoutDialog}
            />
        </AuthWrapper1>
    );
};

export default observer(Login);
