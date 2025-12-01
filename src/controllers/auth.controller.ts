import type { Request, Response } from "express";
const firebase = require("../firebase");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const USERS_COLLECTION = firebase.db.collection("users");
const JWT_SECRET = "SUPER_SECRET_KEY_CHANGE"; // Troque depois!

// ---------------------------
// REGISTER
// ---------------------------
async function register(req: Request, res: Response) {
    const { username, email, password } = req.body;

    if (!username || !email || !password)
        return res.status(400).json({ message: "Dados incompletos" });

    // Verificar se email já existe
    const emailExists = await USERS_COLLECTION.where("email", "==", email).get();
    if (!emailExists.empty)
        return res.status(400).json({ message: "Email já cadastrado" });

    // Hash de senha
    const hashed = await bcrypt.hash(password, 10);

    const userData = {
        username,
        email,
        password: hashed,
        createdAt: new Date().toISOString(),
    };

    const docRef = await USERS_COLLECTION.add(userData);

    return res.status(201).json({
        message: "Usuário registrado!",
        userId: docRef.id,
    });
}

// ---------------------------
// LOGIN
// ---------------------------
async function login(req: Request, res: Response) {
    const { email, password } = req.body;

    if (!email || !password)
        return res.status(400).json({ message: "Dados incompletos" });

    // Encontrar usuário
    const snapshot = await USERS_COLLECTION.where("email", "==", email).get();
    if (snapshot.empty)
        return res.status(400).json({ message: "Usuário não encontrado" });

    const user = snapshot.docs[0].data();
    const userId = snapshot.docs[0].id;

    // Comparar senha
    const match = await bcrypt.compare(password, user.password);
    if (!match)
        return res.status(401).json({ message: "Senha incorreta" });

    // Gerar token
    const token = jwt.sign(
        { userId, username: user.username, email: user.email },
        JWT_SECRET,
        { expiresIn: "7d" }
    );

    return res.json({
        message: "Login bem-sucedido",
        token,
        user: { id: userId, username: user.username, email: user.email },
    });
}

export = { register, login };
