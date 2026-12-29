export const MODEL: string;
export const MAX_HISTORY_MESSAGES: number;
export const MAX_MESSAGE_CHARS: number;
export const MAX_TOTAL_CHARS: number;
export const MAX_PAYLOAD_BYTES: number;
export const MAX_COMPLETION_TOKENS: number;
export const RATE_LIMIT_WINDOW_MS: number;
export const RATE_LIMIT_MAX_REQUESTS: number;
export const SYSTEM_PROMPT: string;

export function resetRateLimitBuckets(): void;
export function getRequestHost(headers: unknown, fallbackHost?: string): string;
export function getClientIp(headers: unknown, fallbackIp?: string): string;
export function isSameOriginRequest(headers: unknown, requestHost?: string): boolean;
export function checkRateLimit(
  ip: string,
  now?: number
): { allowed: boolean; remaining: number; retryAfterMs?: number };
export function validateChatMessages(
  body: unknown
): { ok: true; messages: Array<{ role: "user" | "assistant"; content: string }> } | { ok: false; error: string };
export function buildGroqRequestBody(
  messages: Array<{ role: "user" | "assistant"; content: string }>
): Record<string, unknown>;
export function applyTruncationNotice(data: unknown): unknown;
export function handleChatRequest(
  input: {
    method?: string;
    body?: unknown;
    headers?: unknown;
    host?: string;
    ip?: string;
    apiKey?: string;
  },
  deps?: { fetch?: typeof fetch }
): Promise<{ status: number; body: unknown }>;
