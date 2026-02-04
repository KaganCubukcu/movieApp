import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    IconButton,
    Tooltip,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { useMovies } from '../../context/MovieContext'

const DraggableRow = ({ movie, index, onDelete, onEdit }) => {
    return (
        <Draggable draggableId={movie.id} index={index}>
            {(provided, snapshot) => (
                <TableRow
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    sx={{
                        '&:last-child td, &:last-child th': { border: 0 },
                        bgcolor: snapshot.isDragging ? 'action.hover' : 'background.paper',
                        boxShadow: snapshot.isDragging ? 3 : 0,
                        ...provided.draggableProps.style,
                    }}
                >
                    <TableCell {...provided.dragHandleProps}>
                        <DragIndicatorIcon color='action' />
                    </TableCell>
                    <TableCell sx={{ fontWeight: 500 }}>{movie.title}</TableCell>
                    <TableCell>{movie.director}</TableCell>
                    <TableCell>{movie.year}</TableCell>
                    <TableCell>{movie.genre.join(', ')}</TableCell>
                    <TableCell align='right'>
                        <Tooltip title='Edit'>
                            <IconButton onClick={() => onEdit(movie)} color='primary' size='small' sx={{ mr: 1 }}>
                                <EditIcon />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title='Delete'>
                            <IconButton onClick={() => onDelete(movie.id)} color='error' size='small'>
                                <DeleteIcon />
                            </IconButton>
                        </Tooltip>
                    </TableCell>
                </TableRow>
            )}
        </Draggable>
    )
}

const MovieTable = ({ onDelete, onEdit }) => {
    const { movies, reorderMovies } = useMovies()

    const onDragEnd = (result) => {
        if (!result.destination) return
        reorderMovies(result.source.index, result.destination.index)
    }

    return (
        <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
            <DragDropContext onDragEnd={onDragEnd}>
                <Table sx={{ minWidth: 650 }} aria-label='movie table'>
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            <TableCell sx={{ width: 50 }} />
                            <TableCell sx={{ fontWeight: 'bold' }}>Title</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Director</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Year</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Genre</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', textAlign: 'right' }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <Droppable droppableId='movies-table'>
                        {(provided) => (
                            <TableBody {...provided.droppableProps} ref={provided.innerRef}>
                                {movies.map((movie, index) => (
                                    <DraggableRow
                                        key={movie.id}
                                        movie={movie}
                                        index={index}
                                        onDelete={onDelete}
                                        onEdit={onEdit}
                                    />
                                ))}
                                {provided.placeholder}
                            </TableBody>
                        )}
                    </Droppable>
                </Table>
            </DragDropContext>
        </TableContainer>
    )
}

export default MovieTable
