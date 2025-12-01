
import WebSocket = require("ws");

let clients: Record<string, WebSocket> = {};

function registerClient(userId: string, ws: WebSocket) {
    clients[userId] = ws;
}

function unregisterClient(ws: WebSocket) {
    const ids = Object.keys(clients);
    for (const id of ids) {
        if (clients[id] === ws) {
            delete clients[id];
            break;
        }
    }
}

function sendToUser(userId: string, message: any) {
    const client = clients[userId];
    if (client && client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(message));
    }
}

export = { registerClient, unregisterClient, sendToUser };