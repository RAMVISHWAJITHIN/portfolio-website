import {
    getClientIp,
    getRequestHost,
    handleChatRequest,
} from '../shared/chat.js';

export default async function handler(req, res) {
    const headers = req.headers || {};
    const result = await handleChatRequest({
        method: req.method,
        body: req.body || {},
        headers,
        host: getRequestHost(headers),
        ip: getClientIp(headers, req.socket?.remoteAddress),
        apiKey: process.env.GROQ_API_KEY,
    });

    return res.status(result.status).json(result.body);
}
