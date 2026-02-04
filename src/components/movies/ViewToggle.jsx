import { Box, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'
import ViewListIcon from '@mui/icons-material/ViewList'
import ViewModuleIcon from '@mui/icons-material/ViewModule'
import { useMovies } from '../../context/MovieContext'

const ViewToggle = () => {
    const { viewMode, setViewMode } = useMovies()

    const handleViewChange = (event, nextView) => {
        if (nextView !== null) {
            setViewMode(nextView)
        }
    }

    return (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant='h6' component='h2' sx={{ fontWeight: 600 }}>
                My Movie Collection
            </Typography>
            <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={handleViewChange}
                aria-label='view mode'
                size='small'
                color='primary'
            >
                <ToggleButton value='table' aria-label='table view' sx={{ px: 2 }}>
                    <ViewListIcon sx={{ mr: 1 }} />
                    Table
                </ToggleButton>
                <ToggleButton value='card' aria-label='card view' sx={{ px: 2 }}>
                    <ViewModuleIcon sx={{ mr: 1 }} />
                    Cards
                </ToggleButton>
            </ToggleButtonGroup>
        </Box>
    )
}

export default ViewToggle
