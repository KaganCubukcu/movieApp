import { type Request, type Response, type NextFunction } from "express";
import Jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
    user?: {
        id: number,
        email: string
    }
}

export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ message: "Access denied. No token provided." });

    try {
        const decode = Jwt.verify(token, process.env.JWT_SECRET as string) as { id: number, email: string };

        req.user = decode;
        next();
    } catch (error) {
        res.status(403).json({ message: "Invalid or expired token." });
    }
}