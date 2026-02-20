import { createContext, useContext, useState, useEffect } from 'react'
import { getMovies, createMovie, updateMovie, deleteMovie } from '../api/movie/movies'
import { useAuth } from './AuthContext'

const MovieContext = createContext()

export const useMovies = () => {
  const context = useContext(MovieContext)
  if (!context) {
    throw new Error('useMovies must be used within a MovieProvider')
  }
  return context
}

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  const [viewMode, setViewMode] = useState(() => {
    return localStorage.getItem('viewMode') || 'table'
  })

  useEffect(() => {
    localStorage.setItem('viewMode', viewMode)
  }, [viewMode])

  useEffect(() => {
    const fetchMovies = async () => {
      if (user) {
        try {
          setLoading(true)
          const data = await getMovies()
          setMovies(data.movies || [])
        } catch (error) {
          console.error('Failed to fetch movies', error)
        } finally {
          setLoading(false)
        }
      } else {
        setMovies([])
        setLoading(false)
      }
    }
    fetchMovies()
  }, [user])

  const reorderMovies = async (sourceIndex, destinationIndex) => {
    const result = Array.from(movies)
    const [removed] = result.splice(sourceIndex, 1)
    result.splice(destinationIndex, 0, removed)

    const updatedResult = result.map((movie, index) => ({
      ...movie,
      sort_order: index,
    }))

    setMovies(updatedResult)

    try {
      for (const movie of updatedResult) {
        await updateMovie(movie.id, { sort_order: movie.sort_order })
      }
    } catch (error) {
      console.error('Failed to save new order to database', error)
    }
  }

  const handleDeleteMovie = async (id) => {
    try {
      await deleteMovie(id)
      setMovies((prev) => prev.filter((movie) => movie.id !== id))
    } catch (error) {
      console.error('Failed to delete movie', error)
    }
  }

  const handleAddMovie = async (movie) => {
    try {
      const data = await createMovie(movie)
      setMovies((prev) => [...prev, data.movie])
    } catch (error) {
      console.error('Failed to add movie', error)
    }
  }

  const handleUpdateMovie = async (updatedMovie) => {
    try {
      const data = await updateMovie(updatedMovie.id, updatedMovie)
      setMovies((prev) => prev.map((movie) => (movie.id === updatedMovie.id ? data.movie : movie)))
    } catch (error) {
      console.error('Failed to update movie', error)
    }
  }
  const value = {
    movies,
    loading,
    viewMode,
    setViewMode,
    reorderMovies,
    deleteMovie: handleDeleteMovie,
    addMovie: handleAddMovie,
    updateMovie: handleUpdateMovie,
  }

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
}
