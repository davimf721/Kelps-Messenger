import type { Request, Response } from "express";
import firebase = require("../firebase");
import notify = require("../utils/notifyUser");


type Message = {
    from: string;
    to: string;
    content: string;
    timestamp: string;
};

async function sendMessage(req: Request, res: Response) {
    const { from, to, content } = req.body;

    if (!from || !to || !content) {
        return res.status(400).json({ message: "Dados incompletos." });
    }

    const msg: Message = {
        from,
        to,
        content,
        timestamp: new Date().toISOString(),
    };

    await firebase.db.collection("messages").add(msg);

   notify.sendToUser(to, {
    type: "new_message",
    from,
    content,
});

    return res.status(201).json({
        message: "Mensagem enviada com sucesso!",
        data: msg,
    });
}

async function listMessages(req: Request, res: Response) {
    const fromQuery = req.query.from as string;

    let query = firebase.db.collection("messages") as FirebaseFirestore.Query;

    if (fromQuery) {
        query = query.where("from", "==", fromQuery);
    }

    const snapshot = await query.orderBy("timestamp", "desc").get();

    const result = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    }));

    return res.json(result);
}

export = { sendMessage, listMessages };