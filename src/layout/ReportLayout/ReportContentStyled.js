import { styled } from '@mui/material/styles';

const ReportContentStyled = styled('main')(({ theme }) => ({
    flexGrow: 1,
    backgroundColor: '#F8FAFC',
    minHeight: '100vh',
    paddingTop: '80px',
    paddingBottom: '40px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start'
}));

export default ReportContentStyled;
