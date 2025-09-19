import { Request, Response, NextFunction } from "express";

export function errorHandler(_err: any, _req: Request, res: Response, _next: NextFunction) {
    // TODO: Send message to slack or some kind of chat channel
    res.status(500).json({ message: "Internal Server Error" });
}