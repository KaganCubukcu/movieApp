import { type Request, type Response } from "express";

export const getHome = (req: Request, res: Response) => {
    res.send("MovieApp API is running! 🎬");
};