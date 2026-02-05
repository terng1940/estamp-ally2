import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import PropTypes from 'prop-types';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

const ReportCard = ({ code, description, color, onClick, icon: IconComponent }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    return (
        <Card
            onClick={onClick}
            sx={{
                cursor: 'pointer',
                borderRadius: 2,
                overflow: 'hidden',
                width: '100%',
                height: '100%',
                minHeight: 120,
                background: 'white',
                border: '1px solid #e0e0e0',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                transition: 'all 0.2s ease',
                display: 'flex',
                flexDirection: 'column',
                '&:hover': {
                    boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                    transform: 'translateY(-2px)'
                }
            }}
        >
            {/* Header Section */}
            <Box
                sx={{
                    background: `linear-gradient(90deg, ${color}, ${color}CC)`,
                    color: 'white',
                    px: 2,
                    py: 1.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}
            >
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        fontSize: isMobile ? '1rem' : '1.125rem',
                        color: '#ffffff'
                    }}
                >
                    {code}
                </Typography>

                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        backgroundColor: 'rgba(255,255,255,0.2)'
                    }}
                >
                    {IconComponent ? <IconComponent sx={{ fontSize: 20 }} /> : <AssignmentOutlinedIcon sx={{ fontSize: 20 }} />}
                </Box>
            </Box>

            {/* Content Section */}
            <Box
                sx={{
                    p: 2,
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                }}
            >
                {description && (
                    <Typography
                        variant="body2"
                        sx={{
                            color: 'text.primary',
                            lineHeight: 1.4,
                            fontSize: isMobile ? '0.8rem' : '0.875rem'
                        }}
                    >
                        {description}
                    </Typography>
                )}
            </Box>
        </Card>
    );
};

ReportCard.propTypes = {
    code: PropTypes.string.isRequired,
    description: PropTypes.string,
    color: PropTypes.string,
    onClick: PropTypes.func.isRequired,
    icon: PropTypes.elementType
};

ReportCard.defaultProps = {
    color: '#1976d2'
};

export default ReportCard;
