import { useState } from 'react'
import { Container, Box, Button } from '@mui/material'
import ViewToggle from '../components/movies/ViewToggle'
import MovieTable from '../components/movies/MovieTable'
import MovieCardList from '../components/movies/MovieCardList'
import DeleteConfirm from '../components/movies/DeleteConfirm'
import MovieFormDialog from '../components/movies/MovieFormDialog'
import AnalyticsDashboard from '../components/analytics/AnalyticsDashboard'
import { useMovies } from '../context/MovieContext'
import AddIcon from '@mui/icons-material/Add'

const HomePage = () => {
    const { viewMode, movies, deleteMovie, addMovie, updateMovie } = useMovies()
    const [deleteId, setDeleteId] = useState(null)
    const [formOpen, setFormOpen] = useState(false)
    const [editingMovie, setEditingMovie] = useState(null)

    const handleDeleteClick = (id) => {
        setDeleteId(id)
    }

    const handleDeleteConfirm = () => {
        if (deleteId) {
            deleteMovie(deleteId)
            setDeleteId(null)
        }
    }

    const handleAddClick = () => {
        setEditingMovie(null)
        setFormOpen(true)
    }

    const handleEditClick = (movie) => {
        setEditingMovie(movie)
        setFormOpen(true)
    }

    const handleFormSubmit = (values) => {
        if (editingMovie) {
            updateMovie({ ...editingMovie, ...values })
        } else {
            addMovie(values)
        }
    }

    const selectedMovie = movies.find((m) => m.id === deleteId)

    return (
        <Container maxWidth='lg' sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                <Button
                    variant='contained'
                    startIcon={<AddIcon />}
                    onClick={handleAddClick}
                    sx={{ borderRadius: 2, px: 3 }}
                >
                    Add Movie
                </Button>
            </Box>

            <ViewToggle />

            <Box sx={{ mt: 2 }}>
                {viewMode === 'table' ? (
                    <MovieTable onDelete={handleDeleteClick} onEdit={handleEditClick} />
                ) : (
                    <MovieCardList onDelete={handleDeleteClick} onEdit={handleEditClick} />
                )}
            </Box>

            <DeleteConfirm
                open={Boolean(deleteId)}
                onClose={() => setDeleteId(null)}
                onConfirm={handleDeleteConfirm}
                movieTitle={selectedMovie?.title || ''}
            />

            <MovieFormDialog
                open={formOpen}
                onClose={() => setFormOpen(false)}
                onSubmit={handleFormSubmit}
                movie={editingMovie}
                mode={editingMovie ? 'edit' : 'add'}
            />

            <AnalyticsDashboard />
        </Container>
    )
}

export default HomePage
