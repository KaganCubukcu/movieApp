import { createContext, useContext, useState, useEffect } from 'react'
import { INITIAL_MOVIES } from '../utils/fakeData'

const MovieContext = createContext()

export const useMovies = () => {
    const context = useContext(MovieContext)
    if (!context) {
        throw new Error('useMovies must be used within a MovieProvider')
    }
    return context
}

export const MovieProvider = ({ children }) => {
    const [movies, setMovies] = useState(() => {
        const savedMovies = localStorage.getItem('movies')
        return savedMovies ? JSON.parse(savedMovies) : INITIAL_MOVIES
    })

    const [viewMode, setViewMode] = useState(() => {
        return localStorage.getItem('viewMode') || 'table'
    })

    useEffect(() => {
        localStorage.setItem('movies', JSON.stringify(movies))
    }, [movies])

    useEffect(() => {
        localStorage.setItem('viewMode', viewMode)
    }, [viewMode])

    const reorderMovies = (sourceIndex, destinationIndex) => {
        const result = Array.from(movies)
        const [removed] = result.splice(sourceIndex, 1)
        result.splice(destinationIndex, 0, removed)

        const updatedResult = result.map((movie, index) => ({
            ...movie,
            order: index,
        }))

        setMovies(updatedResult)
    }

    const deleteMovie = (id) => {
        setMovies((prev) => prev.filter((movie) => movie.id !== id))
    }

    const addMovie = (movie) => {
        const newMovie = {
            ...movie,
            id: Date.now().toString(),
            order: movies.length,
        }
        setMovies((prev) => [...prev, newMovie])
    }

    const updateMovie = (updatedMovie) => {
        setMovies((prev) =>
            prev.map((movie) => (movie.id === updatedMovie.id ? updatedMovie : movie))
        )
    }

    const value = {
        movies,
        viewMode,
        setViewMode,
        reorderMovies,
        deleteMovie,
        addMovie,
        updateMovie,
    }

    return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
}
