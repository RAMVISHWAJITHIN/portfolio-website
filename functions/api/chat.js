// Cloudflare Pages Function — same behaviour as the Vercel function in /api/chat.js.
// Served at /api/chat when the site is deployed on Cloudflare Pages.
// Set GROQ_API_KEY in the Pages project: Settings -> Variables and Secrets.

import {
    getClientIp,
    getRequestHost,
    handleChatRequest,
} from '../../shared/chat.js';

const json = (body, status = 200) =>
    new Response(JSON.stringify(body), {
        status,
        headers: { 'Content-Type': 'application/json' }
    });

export async function onRequest({ request, env }) {
    let body = {};
    try {
        body = (await request.json()) || {};
    } catch {
        body = {};
    }

    const result = await handleChatRequest({
        method: request.method,
        body,
        headers: request.headers,
        host: getRequestHost(request.headers, new URL(request.url).host),
        ip: getClientIp(request.headers),
        apiKey: env.GROQ_API_KEY,
    });

    return json(result.body, result.status);
}
