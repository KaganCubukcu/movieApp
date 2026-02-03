import { Box, Typography, Button, Container, Paper } from '@mui/material'
import { useNavigate } from 'react-router-dom'

const LoginPage = () => {
    const navigate = useNavigate()

    const handleLogin = () => {
        navigate('/dashboard')
    }

    return (
        <Container maxWidth='sm'>
            <Box
                sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: 2 }}>
                    <Typography component='h1' variant='h5' align='center' gutterBottom>
                        Movie App Login
                    </Typography>
                    <Box sx={{ mt: 1 }}>
                        <Typography variant='body2' color='text.secondary' align='center' sx={{ mb: 3 }}>
                            This is a static login page. No password is required.
                        </Typography>
                        <Button
                            fullWidth
                            variant='contained'
                            color='primary'
                            size='large'
                            onClick={handleLogin}
                            sx={{ py: 1.5 }}
                        >
                            Sign In
                        </Button>
                    </Box>
                </Paper>
            </Box>
        </Container>
    )
}

export default LoginPage
