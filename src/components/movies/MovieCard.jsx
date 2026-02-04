import { Card, CardContent, CardMedia, Typography, Box, IconButton, Tooltip, Chip } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator'

const MovieCard = ({ movie, onDelete, provided, isDragging }) => {
    return (
        <Card
            ref={provided.innerRef}
            {...provided.draggableProps}
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transition: 'box-shadow 0.2s',
                ...(isDragging && {
                    boxShadow: 6,
                }),
                '&:hover': {
                    boxShadow: 4,
                },
                ...provided.draggableProps.style,
            }}
        >
            <Box
                {...provided.dragHandleProps}
                sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    zIndex: 1,
                    bgcolor: 'rgba(255,255,255,0.8)',
                    borderRadius: '50%',
                    display: 'flex',
                }}
            >
                <DragIndicatorIcon color='action' fontSize='small' sx={{ m: 0.5 }} />
            </Box>

            <CardMedia
                component='img'
                height='200'
                image={movie.poster}
                alt={movie.title}
                sx={{ objectFit: 'cover' }}
            />
            <CardContent sx={{ flexGrow: 1, pt: 2 }}>
                <Typography gutterBottom variant='h6' component='h3' noWrap sx={{ fontWeight: 600 }}>
                    {movie.title}
                </Typography>
                <Typography variant='body2' color='text.secondary' gutterBottom>
                    {movie.director} • {movie.year}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                    {movie.genre.map((g) => (
                        <Chip key={g} label={g} size='small' variant='outlined' sx={{ fontSize: '0.7rem' }} />
                    ))}
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 'auto' }}>
                    <Tooltip title='Delete'>
                        <IconButton
                            onClick={() => onDelete(movie.id)}
                            color='error'
                            size='small'
                        >
                            <DeleteIcon />
                        </IconButton>
                    </Tooltip>
                </Box>
            </CardContent>
        </Card>
    )
}

export default MovieCard
