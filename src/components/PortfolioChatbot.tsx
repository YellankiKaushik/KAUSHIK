import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { assistantStarters } from "@/data/assistantStarters";
import { isAIEnhancedCategory } from "@/utils/portfolioChatPolicy.mjs";
import { trackEvent } from "@/utils/analytics";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

type QuestionSource = "starter" | "manual";
type AnswerSource = "openrouter" | "local_fallback" | "local_only";

const initialAssistantMessage =
  "Hi, I'm Kaushik's portfolio assistant. I help recruiters review verified portfolio information about his AI systems, projects, skills, experience, challenge participation, technology events, writing, and contact links.";
const assistantRequestTimeoutMs = 15_000;
const useServer = import.meta.env.BASE_URL === "/" && import.meta.env.VITE_PORTFOLIO_CHAT_API === "enabled";

// Link only application-generated portfolio routes. Visitor text is always plain text.
function citedAnswer(text: string, close: () => void) {
  const citation = /(?:^|(?<=[\s(]))(?:Read |Source: )?(\/(?:project\/[a-z0-9-]+|event\/[a-z0-9-]+|challenges\/[a-z0-9-]+|experience(?:\/[a-z0-9-]+)?|projects|events|newsletter|writing|(?=#))(?:#[a-z0-9-]+)?)(?=$|[\s.,;)])/g;
  const fragments = [];
  let offset = 0;
  for (const match of text.matchAll(citation)) {
    fragments.push(text.slice(offset, match.index));
    fragments.push(<Link key={match.index} to={match[1]} className="underline underline-offset-2" onClick={close}>{match[0]}</Link>);
    offset = match.index + match[0].length;
  }
  return [...fragments, text.slice(offset)];
}

const transcriptLimit = 25;
const loadAnswers = () => import("@/utils/portfolioChatbotEngine");

async function readChatResponse(response: Response) {
  const maxBytes = 24_000;
  if (!response.body || Number(response.headers.get("content-length")) > maxBytes) {
    throw new Error("Invalid portfolio chat response.");
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let body = "";
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(body + decoder.decode());
      length += value.byteLength;
      if (length > maxBytes) {
        void reader.cancel().catch(() => {});
        throw new Error("Portfolio chat response is too large.");
      }
      body += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

const createMessage = (
  role: ChatMessage["role"],
  content: string
): ChatMessage => ({
  id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  role,
  content,
});

const getLengthBucket = (message: string) => {
  if (message.length <= 60) return "short";
  if (message.length <= 180) return "medium";
  return "long";
};

const getStarterEventName = (category: string, starterIndex: number) => {
  if (starterIndex === 0) return "chatbot_recruiter_summary_click";
  if (category === "challenges") return "chatbot_challenge_question_click";
  if (starterIndex === 5) return "chatbot_proof_links_question_click";
  return "chatbot_starter_question_clicked";
};

const PortfolioChatbot = () => {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    createMessage("assistant", initialAssistantMessage),
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const pendingRequest = useRef<AbortController | null>(null);
  const contextId = useRef<string>();
  const priorId = useRef<string>();
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const focusInputAfterReset = useRef(false);

  const widgetRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  useEffect(() => {
    if (isOpen) closeRef.current?.focus();
    else if (wasOpen.current) launcherRef.current?.focus();
    wasOpen.current = isOpen;
  }, [isOpen]);
  useEffect(() => {
    const log = messagesRef.current;
    if (log && messages.length > 1) log.scrollTop = log.scrollHeight;
  }, [messages, isOpen]);
  useEffect(() => {
    if (focusInputAfterReset.current && !isLoading) {
      focusInputAfterReset.current = false;
      inputRef.current?.focus();
    }
  }, [isLoading, messages]);

  useEffect(() => {
    // Some mobile browsers shrink only the visual viewport when the keyboard opens.
    const viewport = window.visualViewport;
    const widget = widgetRef.current;
    if (!isOpen || !viewport || !widget) return;

    const syncViewport = () => {
      const inset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      if (inset > 0 && viewport.scale === 1) {
        widget.style.setProperty("--chat-keyboard", `${inset}px`);
        widget.style.setProperty("--chat-viewport", `${viewport.height}px`);
        widget.toggleAttribute("data-short-keyboard", viewport.height < 300);
      } else {
        widget.style.removeProperty("--chat-keyboard");
        widget.style.removeProperty("--chat-viewport");
        widget.removeAttribute("data-short-keyboard");
      }
    };

    syncViewport();
    viewport.addEventListener("resize", syncViewport);
    viewport.addEventListener("scroll", syncViewport);
    return () => {
      viewport.removeEventListener("resize", syncViewport);
      viewport.removeEventListener("scroll", syncViewport);
      widget.style.removeProperty("--chat-keyboard");
      widget.style.removeProperty("--chat-viewport");
      widget.removeAttribute("data-short-keyboard");
    };
  }, [isOpen]);

  useEffect(() => {
    if (!pendingRequest.current) return;
    pendingRequest.current.abort();
    pendingRequest.current = null;
    setIsLoading(false);
  }, [pathname]);
  useEffect(() => () => {
    pendingRequest.current?.abort();
    pendingRequest.current = null;
  }, []);

  const addUserPrompt = async (
    prompt: string,
    questionSource: QuestionSource = "manual",
    starterIndex = 0
  ) => {
    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt || pendingRequest.current) return;

    const userMessage = createMessage("user", trimmedPrompt);
    const controller = new AbortController();
    pendingRequest.current = controller;
    const engine = await loadAnswers().catch(() => null);
    if (pendingRequest.current !== controller) return;
    if (!engine) {
      setMessages(current => [...current, createMessage("assistant", "The assistant could not load. Reload this page to try again.")].slice(-transcriptLimit));
      pendingRequest.current = null;
      setIsLoading(false);
      return;
    }
    const previousContextId = contextId.current;
    const localResult = engine.getPortfolioAnswer(trimmedPrompt, previousContextId, priorId.current);
    if (localResult.contextId !== previousContextId) priorId.current = localResult.contextId ? previousContextId : undefined;
    contextId.current = localResult.contextId;
    const shouldUseAI = useServer && isAIEnhancedCategory(localResult.category);
    const assistantMessage = createMessage("assistant", localResult.content);

    setMessages((currentMessages) => [
      ...currentMessages,
      userMessage,
      assistantMessage,
    ].slice(-transcriptLimit));
    setInputValue("");

    if (questionSource === "starter") {
      trackEvent(getStarterEventName(localResult.category, starterIndex), {
        starter_index: starterIndex,
        question_category: localResult.category,
      });
    }
    trackEvent("chatbot_question_submitted", {
      question_source: questionSource,
      question_category: localResult.category,
      uses_ai: shouldUseAI,
      length_bucket: getLengthBucket(trimmedPrompt),
    });

    if (!shouldUseAI) {
      trackEvent("chatbot_answer_returned", {
        answer_source: "local_only",
        question_category: localResult.category,
        uses_ai: false,
      });
      pendingRequest.current = null;
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const timeout = window.setTimeout(() => controller.abort(), assistantRequestTimeoutMs);

    try {
      const response = await fetch("/api/portfolio-chat", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmedPrompt,
          ...(previousContextId && localResult.contextId === previousContextId
            ? { contextId: previousContextId } : {}),
        }),
      });

      if (!response.ok) {
        throw new Error("Portfolio chat API request failed.");
      }

      const data = await readChatResponse(response);
      if (pendingRequest.current !== controller) return;
      const answerSource: AnswerSource = data?.source === "openrouter" &&
        data.answer === localResult.content ? "openrouter" : "local_fallback";

      trackEvent("chatbot_answer_returned", {
        answer_source: answerSource,
        question_category: localResult.category,
        uses_ai: true,
      });

    } catch {
      if (pendingRequest.current !== controller) return;
      trackEvent("chatbot_api_error", {
        question_category: localResult.category,
        fallback_used: true,
      });
      trackEvent("chatbot_answer_returned", {
        answer_source: "local_fallback",
        question_category: localResult.category,
        uses_ai: true,
      });
    } finally {
      window.clearTimeout(timeout);
      if (pendingRequest.current === controller) {
        pendingRequest.current = null;
        setIsLoading(false);
      }
    }
  };

  const openChatbot = () => {
    void loadAnswers().catch(() => {});
    setIsOpen(true);
    trackEvent("chatbot_opened");
  };

  const cancelPending = () => {
    pendingRequest.current?.abort();
    pendingRequest.current = null;
    setIsLoading(false);
  };

  const resetChat = () => {
    focusInputAfterReset.current = true;
    cancelPending();
    contextId.current = undefined;
    priorId.current = undefined;
    setInputValue("");
    setMessages([createMessage("assistant", initialAssistantMessage)]);
  };

  const closeChatbot = () => {
    cancelPending();
    setIsOpen(false);
    trackEvent("chatbot_closed");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    addUserPrompt(inputValue);
    inputRef.current?.focus();
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      addUserPrompt(inputValue);
    }
  };

  return (
    <div className="chat-widget" ref={widgetRef} onKeyDown={event => {
      if (event.key === "Escape" && isOpen) closeChatbot();
    }}>
      <button
        type="button"
        ref={launcherRef}
        data-tour-target="assistant"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={isOpen ? "portfolio-assistant" : undefined}
        aria-label={isOpen ? "Close Kaushik portfolio assistant" : "Open Kaushik portfolio assistant"}
        title="Kaushik portfolio assistant"
        onClick={isOpen ? closeChatbot : openChatbot}
        className="chat-trigger golden-surface"
      >
        <MessageCircle size={21} aria-hidden="true" />
      </button>
      {isOpen && (
        <section id="portfolio-assistant" role="dialog" aria-labelledby="assistant-title" className="chat-dialog">
          <div className="chat-surface golden-surface">
            <div className="chat-heading">
              <div className="chat-title">
                <span className="chat-mark"><Bot size={19} aria-hidden="true" /></span>
                <h2 id="assistant-title">Kaushik Portfolio Assistant</h2>
              </div>
              <button type="button" ref={closeRef} aria-label="Close chat panel" onClick={closeChatbot}
                className="chat-close">
                <X size={17} aria-hidden="true" />
              </button>
            </div>

            <div ref={messagesRef} className="chat-scroll">
              <div className="chat-starters">
                <p className="meta">Starter questions</p>
                {import.meta.env.BASE_URL === "/" && (
                  <p className="text-sm text-body-foreground">
                    {useServer
                      ? "Eligible questions go to the portfolio server. An optional provider can receive approved portfolio evidence."
                      : "Answers come from public portfolio records. Your questions stay in this tab."} Avoid entering personal information.
                  </p>
                )}
                <div className="chat-starter-grid">
                  {assistantStarters.map((question, index) => (
                    <button key={question} type="button" onClick={() => void addUserPrompt(question, "starter", index)}
                      disabled={isLoading}>
                      {question}
                    </button>
                  ))}
                </div>
                <button type="button" onClick={resetChat} className="min-h-11 text-sm underline">
                  Clear conversation
                </button>
              </div>

              <div role="log" aria-label="Conversation" aria-live="polite" className="space-y-3">
                {messages.map(message => (
                  <div key={message.id} className={message.role === "user" ? "flex justify-end" : "flex"}>
                    <div className={`chat-message max-w-[88%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                      message.role === "user" ? "chat-user-message text-foreground" : "border border-line bg-surface text-foreground"
                    }`}>
                      {message.role === "assistant" ? citedAnswer(message.content, closeChatbot) : message.content}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t border-line p-3">
              <textarea ref={inputRef} maxLength={1000} aria-label="Ask Kaushik portfolio assistant a question" value={inputValue}
                onChange={event => setInputValue(event.target.value)} onKeyDown={handleInputKeyDown} rows={1}
                placeholder="Ask about projects, skills, proof..." disabled={isLoading}
                className="chat-input min-w-0 min-h-11 flex-1 resize-none rounded-xl border border-muted-foreground/55 px-3 py-2 text-sm text-body-foreground placeholder:text-muted-foreground"
              />
              <button type="submit" aria-label="Send message to Kaushik portfolio assistant"
                className="action chat-send"
                disabled={!inputValue.trim() || isLoading}>
                <Send size={16} aria-hidden="true" />
              </button>
            </form>
          </div>
        </section>
      )}
    </div>
  );
};

export default PortfolioChatbot;
