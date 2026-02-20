import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  IconButton,
  Tooltip,
  Chip,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator'

const MovieCard = ({
  movie,
  onDelete,
  onEdit,
  setNodeRef,
  dragStyle,
  dragHandleListeners,
  dragHandleAttributes,
  isDragging,
}) => {
  return (
    <Card
      ref={setNodeRef}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        transition: 'box-shadow 0.2s',
        ...dragStyle,
        ...(isDragging && {
          boxShadow: 6,
        }),
        '&:hover': {
          boxShadow: 4,
        },
      }}
    >
      <Box
        {...dragHandleListeners}
        {...dragHandleAttributes}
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
        image={movie.poster || 'https://placehold.co/600x400/000000/FFFFFF/png?text=No+Poster'}
        alt={movie.title}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1, pt: 2, display: 'flex', flexDirection: 'column' }}>
        <Typography gutterBottom variant='h6' component='h3' noWrap sx={{ fontWeight: 600 }}>
          {movie.title}
        </Typography>
        <Typography variant='body2' color='text.secondary' gutterBottom>
          Release Date: {movie.release_date || 'Unknown'}
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
          {movie.rating && (
            <Chip
              label={`⭐ ${movie.rating}`}
              size='small'
              color='primary'
              variant='outlined'
              sx={{ fontSize: '0.8rem', fontWeight: 'bold' }}
            />
          )}
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 'auto', gap: 1 }}>
          <Tooltip title='Edit'>
            <IconButton onClick={() => onEdit(movie)} color='primary' size='small'>
              <EditIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title='Delete'>
            <IconButton onClick={() => onDelete(movie.id)} color='error' size='small'>
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </CardContent>
    </Card>
  )
}

export default MovieCard
