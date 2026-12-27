import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { HiOutlineChatBubbleLeftRight, HiOutlineXMark } from "react-icons/hi2";
import { SYSTEM_PROMPT } from "../data/chatPrompt";
import { useChatBot } from "../context/ChatBotProvider";
import { ChatMessage, sendChatRequest } from "../utils/chatApi";
import "./styles/ChatBot.css";

const WELCOME_MESSAGE =
  "Hi! I'm RVJ's AI assistant. Ask me about his projects, skills, experience, or anything about his developer journey.";

const QUICK_PROMPTS = [
  "Tell me about RVJ.",
  "Show me his projects.",
  "What technologies does he use?",
  "How can I contact him?",
];

const ChatBot = () => {
  const { isOpen, toggleChat, closeChat } = useChatBot();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: WELCOME_MESSAGE },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setHasOpened(true);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 180);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        closeChat();
        launcherRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeChat]);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;

    const updateViewport = () => {
      document.documentElement.style.setProperty(
        "--chatbot-vvh",
        `${viewport.height}px`
      );
    };

    updateViewport();
    viewport.addEventListener("resize", updateViewport);
    viewport.addEventListener("scroll", updateViewport);
    return () => {
      viewport.removeEventListener("resize", updateViewport);
      viewport.removeEventListener("scroll", updateViewport);
    };
  }, []);

  const sendMessage = async (rawText?: string) => {
    const userInput = (rawText ?? input).trim();
    if (!userInput || isLoading) return;

    const userMessage: ChatMessage = { role: "user", content: userInput };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const reply = await sendChatRequest([
        { role: "system", content: SYSTEM_PROMPT },
        ...nextMessages.filter((message) => message.role !== "system"),
      ]);

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (error) {
      const friendly =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Sorry, I couldn't reply just now. ${friendly}`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendMessage();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage();
    }
  };

  const canSend = input.trim().length > 0 && !isLoading;
  const showQuickPrompts = messages.length === 1 && !isLoading;

  return (
    <div className={`chatbot-root ${isOpen ? "is-open" : ""}`}>
      <div
        className={`chatbot-panel ${isOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="false"
        aria-labelledby="chatbot-title"
        aria-hidden={!isOpen}
        data-lenis-prevent
      >
        <div className="chatbot-header">
          <div className="chatbot-header-copy">
            <h2 id="chatbot-title">RVJ's AI assistant</h2>
            <p className="chatbot-status">
              <span className="chatbot-status-dot" aria-hidden="true" />
              Online
            </p>
          </div>
          <button
            type="button"
            className="chatbot-icon-btn"
            onClick={() => {
              closeChat();
              launcherRef.current?.focus();
            }}
            aria-label="Minimize chat"
            data-cursor="disable"
          >
            <HiOutlineXMark />
          </button>
        </div>

        <div className="chatbot-body" data-lenis-prevent>
          {hasOpened &&
            messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`chatbot-message ${message.role}`}
              >
                {message.content}
              </div>
            ))}

          {showQuickPrompts && (
            <div className="chatbot-prompts">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="chatbot-prompt"
                  onClick={() => void sendMessage(prompt)}
                  data-cursor="disable"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {isLoading && (
            <div className="chatbot-message assistant chatbot-loading" aria-live="polite">
              <span />
              <span />
              <span />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="chatbot-input-area" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="chatbot-input">
            Message RVJ's AI assistant
          </label>
          <textarea
            id="chatbot-input"
            ref={inputRef}
            className="chatbot-input"
            placeholder="Ask about projects, skills, or experience..."
            value={input}
            rows={1}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            data-cursor="disable"
          />
          <button
            type="submit"
            className="chatbot-send"
            disabled={!canSend}
            aria-label="Send message"
            data-cursor="disable"
          >
            Send
          </button>
        </form>
      </div>

      <button
        ref={launcherRef}
        type="button"
        className="chatbot-launcher"
        onClick={toggleChat}
        aria-label={isOpen ? "Close AI chat" : "Open AI chat"}
        aria-expanded={isOpen}
        data-cursor="disable"
      >
        {isOpen ? <HiOutlineXMark /> : <HiOutlineChatBubbleLeftRight />}
      </button>
    </div>
  );
};

export default ChatBot;
