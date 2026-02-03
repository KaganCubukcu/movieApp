import { Container, Typography, Box, Paper } from '@mui/material'

const HomePage = () => {
    return (
        <Container maxWidth='lg' sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 3 }}>
                <Typography variant='h4' component='h1'>
                    Movie Management
                </Typography>
            </Box>
            <Paper sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant='h6' color='text.secondary'>
                    Movies will be listed, added, and edited here.
                </Typography>
            </Paper>
        </Container>
    )
}

export default HomePage
