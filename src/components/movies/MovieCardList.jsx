import { Box } from '@mui/material'
import { DndContext, PointerSensor, KeyboardSensor, useSensor, useSensors, closestCenter } from '@dnd-kit/core'
import { SortableContext, rectSortingStrategy, sortableKeyboardCoordinates, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useMovies } from '../../context/MovieContext'
import MovieCard from './MovieCard'

const SortableMovieCard = ({ movie, onDelete, onEdit }) => {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
        id: movie.id,
    })

    const dragStyle = {
        transform: CSS.Transform.toString(transform),
        transition,
    }

    return (
        <MovieCard
            movie={movie}
            onDelete={onDelete}
            onEdit={onEdit}
            setNodeRef={setNodeRef}
            dragStyle={dragStyle}
            dragHandleListeners={listeners}
            dragHandleAttributes={attributes}
            isDragging={isDragging}
        />
    )
}

const MovieCardList = ({ onDelete, onEdit }) => {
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
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
            <SortableContext items={movies.map((movie) => movie.id)} strategy={rectSortingStrategy}>
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: '1fr 1fr',
                            md: '1fr 1fr 1fr',
                            lg: '1fr 1fr 1fr 1fr',
                        },
                        gap: 3,
                    }}
                >
                    {movies.map((movie) => (
                        <SortableMovieCard
                            key={movie.id}
                            movie={movie}
                            onDelete={onDelete}
                            onEdit={onEdit}
                        />
                    ))}
                </Box>
            </SortableContext>
        </DndContext>
    )
}

export default MovieCardList
