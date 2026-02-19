import pool from "../config/db.js";
import { type MovieInput } from "../types/movie.types.js";

export const createMovie = async (movieData: MovieInput, userId: number) => {
    const { title, description, release_date, rating, poster_url } = movieData;
    const query = `
    INSERT INTO movies (title, description, release_date, rating, poster_url, user_id) 
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *;
    `
    const values = [title, description, release_date, rating, poster_url, userId];
    const res = await pool.query(query, values);

    return res.rows[0];
};

export const getMoviesByUser = async (userId: number) => {
    const query = `
    SELECT * FROM movies
    WHERE user_id = $1 AND deleted_at IS NULL
    ORDER BY sort_order ASC, created_at DESC;
    `

    const res = await pool.query(query, [userId]);
    return res.rows;
};

export const deleteMovie = async (movieId: number, userId: number) => {
    const query = `
    UPDATE movies
    SET deleted_at = CURRENT_TIMESTAMP
    WHERE id = $1 AND user_id = $2
    RETURNING *;
    `

    const res = await pool.query(query, [movieId, userId]);
    return res.rows[0];
};

export const updateMovie = async (movieId: number, userId: number, movieData: MovieInput) => {
    const { title, description, release_date, rating, poster_url, sort_order } = movieData;

    const query = `
    UPDATE movies
    SET title = $1, description = $2, release_date = $3, rating = $4, poster_url = $5, sort_order = $6, updated_at = CURRENT_TIMESTAMP
    WHERE id = $7 AND user_id = $8 AND deleted_at IS NULL
    RETURNING *;
    `

    const values = [title, description, release_date, rating, poster_url, sort_order, movieId, userId];
    const res = await pool.query(query, values);

    return res.rows[0];
};