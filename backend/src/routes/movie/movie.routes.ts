import { Router } from 'express'
import {
  addMovie,
  deleteUserMovie,
  getUserMovies,
  updateUserMovie,
} from '../../controllers/movie/movie.controller.js'
import { authenticateToken } from '../../middlewares/auth.middleware.js'
import { updateMovie } from '../../services/movie.service.js'

const router = Router()

/**
 * @swagger
 * /movies:
 *   post:
 *     summary: Add a new movie
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               rating: { type: number }
 *               release_date: { type: string }
 *               poster_url: { type: string }
 *     responses:
 *       201:
 *         description: Movie added successfully
 */
router.post('/', authenticateToken, addMovie)

/**
 * @swagger
 * /movies:
 *   get:
 *     summary: Get all movies of the user
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of movies
 */
router.get('/', authenticateToken, getUserMovies)

/**
 * @swagger
 * /movies/{id}:
 *   delete:
 *     summary: Delete a movie
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Movie deleted
 */
router.delete('/:id', authenticateToken, deleteUserMovie)

/**
 * @swagger
 * /movies/{id}:
 *   put:
 *     summary: Update a movie
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               rating: { type: number }
 *               release_date: { type: string }
 *               poster_url: { type: string }
 *               sort_order: { type: integer }
 *     responses:
 *       200:
 *         description: Movie updated successfully
 *       404:
 *         description: Movie not found or unauthorized
 */
router.put('/:id', authenticateToken, updateUserMovie)

export default router
