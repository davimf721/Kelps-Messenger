import type { Request, Response, NextFunction } from "express";
const jwt = require("jsonwebtoken");

const JWT_SECRET = "SUPER_SECRET_KEY_CHANGE";

function auth(req: Request, res: Response, next: NextFunction) {
    const header = req.headers.authorization;

    if (!header)
        return res.status(401).json({ message: "Token não fornecido" });

    const token = header.split(" ")[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        // @ts-ignore
        req.user = decoded;
        next();
    } catch {
        return res.status(401).json({ message: "Token inválido" });
    }
}

export = auth;
