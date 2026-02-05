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
import { DndContext, PointerSensor, KeyboardSensor, useSensor, useSensors, closestCenter } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, sortableKeyboardCoordinates, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useMovies } from '../../context/MovieContext'

const SortableRow = ({ movie, onDelete, onEdit }) => {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
        id: movie.id,
    })

    const dragStyle = {
        transform: CSS.Transform.toString(transform),
        transition,
    }

    return (
        <TableRow
            ref={setNodeRef}
            sx={{
                '&:last-child td, &:last-child th': { border: 0 },
                bgcolor: isDragging ? 'action.hover' : 'background.paper',
                boxShadow: isDragging ? 3 : 0,
                ...dragStyle,
            }}
        >
            <TableCell {...listeners} {...attributes}>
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
    )
}

const MovieTable = ({ onDelete, onEdit }) => {
    const { movies, reorderMovies } = useMovies()

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    )

    const onDragEnd = ({ active, over }) => {
        if (!over || active.id === over.id) return
        const oldIndex = movies.findIndex((movie) => movie.id === active.id)
        const newIndex = movies.findIndex((movie) => movie.id === over.id)
        reorderMovies(oldIndex, newIndex)
    }

    return (
        <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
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
                    <SortableContext items={movies.map((movie) => movie.id)} strategy={verticalListSortingStrategy}>
                        <TableBody>
                            {movies.map((movie) => (
                                <SortableRow key={movie.id} movie={movie} onDelete={onDelete} onEdit={onEdit} />
                            ))}
                        </TableBody>
                    </SortableContext>
                </Table>
            </DndContext>
        </TableContainer>
    )
}

export default MovieTable
