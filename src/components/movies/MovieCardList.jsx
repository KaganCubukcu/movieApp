import { Box } from '@mui/material'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { useMovies } from '../../context/MovieContext'
import MovieCard from './MovieCard'

const MovieCardList = ({ onDelete, onEdit }) => {
    const { movies, reorderMovies } = useMovies()

    const onDragEnd = (result) => {
        if (!result.destination) return
        reorderMovies(result.source.index, result.destination.index)
    }

    return (
        <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId='movies-cards' direction='horizontal'>
                {(provided) => (
                    <Box
                        {...provided.droppableProps}
                        ref={provided.innerRef}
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
                        {movies.map((movie, index) => (
                            <Draggable key={movie.id} draggableId={movie.id} index={index}>
                                {(provided, snapshot) => (
                                    <MovieCard
                                        movie={movie}
                                        onDelete={onDelete}
                                        onEdit={onEdit}
                                        provided={provided}
                                        isDragging={snapshot.isDragging}
                                    />
                                )}
                            </Draggable>
                        ))}
                        {provided.placeholder}
                    </Box>
                )}
            </Droppable>
        </DragDropContext>
    )
}

export default MovieCardList
