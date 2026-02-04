import { useState } from 'react'
import { Container, Box } from '@mui/material'
import ViewToggle from '../components/movies/ViewToggle'
import MovieTable from '../components/movies/MovieTable'
import MovieCardList from '../components/movies/MovieCardList'
import DeleteConfirm from '../components/movies/DeleteConfirm'
import { useMovies } from '../context/MovieContext'

const HomePage = () => {
    const { viewMode, movies, deleteMovie } = useMovies()
    const [deleteId, setDeleteId] = useState(null)

    const handleDeleteClick = (id) => {
        setDeleteId(id)
    }

    const handleDeleteConfirm = () => {
        if (deleteId) {
            deleteMovie(deleteId)
            setDeleteId(null)
        }
    }

    const selectedMovie = movies.find((m) => m.id === deleteId)

    return (
        <Container maxWidth='lg' sx={{ mt: 4, mb: 4 }}>
            <ViewToggle />

            <Box sx={{ mt: 2 }}>
                {viewMode === 'table' ? (
                    <MovieTable onDelete={handleDeleteClick} />
                ) : (
                    <MovieCardList onDelete={handleDeleteClick} />
                )}
            </Box>

            <DeleteConfirm
                open={Boolean(deleteId)}
                onClose={() => setDeleteId(null)}
                onConfirm={handleDeleteConfirm}
                movieTitle={selectedMovie?.title || ''}
            />
        </Container>
    )
}

export default HomePage
