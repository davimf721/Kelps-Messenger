import express = require("express");
import http = require("http");
import WebSocket = require("ws");
import usersRoutes = require("./routes/users.routes");
import messagesRoutes = require("./routes/messages.routes");
import notifyUser = require("./utils/notifyUser");

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
const app = express();
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

wss.on("connection", (ws: any) => {
    console.log("Cliente conectado");

    ws.on("message", (msg: string) => {
        const data = JSON.parse(msg);

        if (data.type === "register") {
            notifyUser.registerClient(data.userId, ws);
            console.log("Usuário registrado:", data.userId);
        }
    });

    ws.on("close", () => {
        notifyUser.unregisterClient(ws);
        console.log("Cliente desconectado");
    });
});

// ROTAS
app.use("/users", usersRoutes);
app.use("/messages", messagesRoutes);

server.listen(PORT, () => {
    console.log(`Servidor + WebSocket rodando em http://localhost:${PORT}`);
});
