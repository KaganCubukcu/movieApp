import { Box } from '@mui/material'
import Header from './Header'

const Layout = ({ children }) => {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Header />
            <Box component='main' sx={{ flexGrow: 1, py: 3 }}>
                {children}
            </Box>
            <Box
                component='footer'
                sx={{
                    py: 3,
                    px: 2,
                    mt: 'auto',
                    backgroundColor: (theme) =>
                        theme.palette.mode === 'light' ? theme.palette.grey[200] : theme.palette.grey[800],
                    textAlign: 'center',
                }}
            >
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    Movie Application &copy; {new Date().getFullYear()}
                </Box>
            </Box>
        </Box>
    )
}

export default Layout
