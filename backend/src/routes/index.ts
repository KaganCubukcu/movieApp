import { Router } from "express";
import { getHome } from "../controllers/home.controller.js";
import authRoutes from "./auth/auth.routes.js";
import movieRoutes from "./movie/movie.routes.js";

const router = Router();

router.get("/", getHome);
router.use("/auth", authRoutes);
router.use("/movies", movieRoutes);

export default router;