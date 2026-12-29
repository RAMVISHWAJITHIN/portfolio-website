export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatApiResponse {
  choices?: Array<{
    finish_reason?: string;
    message?: {
      content?: string;
    };
  }>;
  error?: string;
}

export async function sendChatRequest(
  messages: ChatMessage[]
): Promise<string> {
  let response: Response;

  try {
    response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ messages }),
    });
  } catch {
    throw new Error("Network error. Please check your connection and try again.");
  }

  const responseText = await response.text();

  if (!responseText.trim()) {
    throw new Error(`Empty API response (HTTP ${response.status})`);
  }

  let data: ChatApiResponse;

  try {
    data = JSON.parse(responseText) as ChatApiResponse;
  } catch {
    throw new Error("The assistant returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(data?.error || `API request failed: ${response.status}`);
  }

  const reply = data?.choices?.[0]?.message?.content;

  if (typeof reply !== "string" || !reply.trim()) {
    throw new Error("No assistant message found in API response");
  }

  return reply.trim();
}
