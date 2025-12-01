import type { Request, Response } from "express";

function register(req: Request, res: Response) {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ message: "Dados incompletos. 'name', 'email' e 'password' são obrigatórios." });
    }

    return res.status(201).json({ message: "Usuário registrado com sucesso!", data: { name, email } });
}

function login(req: Request, res: Response) {
    const { email, password } = req.body;

    if (email === "admin@teste.com" && password === "1234") {
        return res.json({ token: "TOKEN_FICTICIO" });
    }

    return res.status(401).json({ message: "Credenciais inválidas." });
}


export = { register, login };

