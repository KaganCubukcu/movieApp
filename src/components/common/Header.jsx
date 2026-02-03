import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import MovieIcon from '@mui/icons-material/Movie'

const Header = () => {
    const navigate = useNavigate()

    const handleLogout = () => {
        navigate('/login')
    }

    return (
        <AppBar position='static' elevation={1}>
            <Toolbar>
                <MovieIcon sx={{ mr: 2 }} />
                <Typography variant='h6' component='div' sx={{ flexGrow: 1, fontWeight: 600 }}>
                    MovieApp
                </Typography>
                <Box>
                    <Button color='inherit' onClick={handleLogout}>
                        Logout
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    )
}

export default Header
