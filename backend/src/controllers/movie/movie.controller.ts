import { type Response } from "express";
import { type AuthRequest } from "../../middlewares/auth.middleware.js";
import * as movieService from "../../services/movie.service.js"

export const addMovie = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ message: "Unauthorized: User ID not found" });
        };
        const movie = await movieService.createMovie(req.body, userId);

        res.status(201).json({
            message: "Movie added successfully",
            movie
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error while adding movie" });
    }
}

export const getUserMovies = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const movies = await movieService.getMoviesByUser(userId);

        res.status(200).json({
            count: movies.length,
            movies
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching movies" });
    }
}

export const deleteUserMovie = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;
        const movieId = req.params.id;

        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const deletedMovie = await movieService.deleteMovie(Number(movieId), userId);

        if (!deletedMovie) {
            return res.status(404).json({ message: "Movie not found or not your movie" });
        };

        res.status(200).json({
            message: "Movie deleted successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting movie" });
    }
}

export const updateUserMovie = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;
        const movieId = req.params.id;

        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const updatedMovie = await movieService.updateMovie(Number(movieId), userId, req.body);

        if (!updatedMovie) {
            return res.status(404).json({ message: "Movie not found or unauthorized to edit" });
        }

        res.status(200).json({
            message: "Movie updated successfully!",
            movie: updatedMovie
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error updating movie" });
    }
}