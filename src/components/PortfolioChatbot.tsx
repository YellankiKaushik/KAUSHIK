import { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { suggestedChatbotQuestions } from "@/data/portfolioKnowledge";
import { getPortfolioAnswer } from "@/utils/portfolioChatbotEngine";
import { isAIEnhancedCategory } from "@/utils/portfolioChatPolicy";
import { trackEvent } from "@/utils/analytics";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

type QuestionSource = "starter" | "manual";
type AnswerSource = "openrouter" | "local_fallback" | "local_only";

const initialAssistantMessage =
  "Hi, I'm Kaushik's portfolio assistant. I help recruiters review verified portfolio information about his AI systems, projects, skills, experience, challenge participation, writing, and contact links.";
const assistantRequestTimeoutMs = 15_000;

const createMessage = (
  role: ChatMessage["role"],
  content: string
): ChatMessage => ({
  id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  role,
  content,
});

const getRecentConversation = (messages: ChatMessage[]) =>
  messages
    .filter((message) => message.content !== initialAssistantMessage)
    .slice(-6)
    .map(({ role, content }) => ({ role, content }));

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
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    createMessage("assistant", initialAssistantMessage),
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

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

  const starterQuestions = useMemo(
    () => suggestedChatbotQuestions.slice(0, 6),
    []
  );

  const addUserPrompt = async (
    prompt: string,
    questionSource: QuestionSource = "manual"
  ) => {
    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt || isLoading) return;

    const userMessage = createMessage("user", trimmedPrompt);
    const localResult = getPortfolioAnswer(trimmedPrompt);
    const localAnswer = localResult.content;
    const shouldUseAI = import.meta.env.BASE_URL === "/" && isAIEnhancedCategory(localResult.category);
    const assistantMessage = createMessage(
      "assistant",
      shouldUseAI ? "Thinking..." : localAnswer
    );

    setMessages((currentMessages) => [
      ...currentMessages,
      userMessage,
      assistantMessage,
    ]);
    setInputValue("");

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
      return;
    }

    setIsLoading(true);
    const controller = new AbortController();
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
          localAnswer,
          category: localResult.category,
          conversation: getRecentConversation(messages),
        }),
      });

      if (!response.ok) {
        throw new Error("Portfolio chat API request failed.");
      }

      const data = await response.json();
      let answer = localAnswer;
      let answerSource: AnswerSource = "local_fallback";

      if (
        data?.source === "openrouter" &&
        typeof data?.answer === "string" &&
        data.answer.trim()
      ) {
        answer = data.answer.trim();
        answerSource = "openrouter";
      }

      trackEvent("chatbot_answer_returned", {
        answer_source: answerSource,
        question_category: localResult.category,
        uses_ai: true,
      });

      setMessages((currentMessages) =>
        currentMessages.map((message) =>
          message.id === assistantMessage.id
            ? { ...message, content: answer }
            : message
        )
      );
    } catch {
      trackEvent("chatbot_api_error", {
        question_category: localResult.category,
        fallback_used: true,
      });
      trackEvent("chatbot_answer_returned", {
        answer_source: "local_fallback",
        question_category: localResult.category,
        uses_ai: true,
      });
      setMessages((currentMessages) =>
        currentMessages.map((message) =>
          message.id === assistantMessage.id
            ? { ...message, content: localAnswer }
            : message
        )
      );
    } finally {
      window.clearTimeout(timeout);
      setIsLoading(false);
    }
  };

  const openChatbot = () => {
    setIsOpen(true);
    trackEvent("chatbot_opened");
  };

  const closeChatbot = () => {
    setIsOpen(false);
    trackEvent("chatbot_closed");
  };

  const handleStarterQuestionClick = (question: string, starterIndex: number) => {
    const localResult = getPortfolioAnswer(question);

    trackEvent(getStarterEventName(localResult.category, starterIndex), {
      starter_index: starterIndex,
      question_category: localResult.category,
    });

    addUserPrompt(question, "starter");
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
            <header className="chat-heading">
              <div className="chat-title">
                <span className="chat-mark"><Bot size={19} aria-hidden="true" /></span>
                <h2 id="assistant-title">Kaushik Portfolio Assistant</h2>
              </div>
              <button type="button" ref={closeRef} aria-label="Close chat panel" onClick={closeChatbot}
                className="chat-close">
                <X size={17} aria-hidden="true" />
              </button>
            </header>

            <div ref={messagesRef} className="chat-scroll">
              <div className="chat-starters">
                <p className="meta">Starter questions</p>
                <div className="chat-starter-grid">
                  {starterQuestions.map((question, index) => (
                    <button key={question} type="button" onClick={() => handleStarterQuestionClick(question, index)}
                      disabled={isLoading}>
                      {question}
                    </button>
                  ))}
                </div>
              </div>

              <div role="log" aria-label="Conversation" aria-live="polite" className="space-y-3">
                {messages.map(message => (
                  <div key={message.id} className={message.role === "user" ? "flex justify-end" : "flex"}>
                    <div className={`chat-message max-w-[88%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                      message.role === "user" ? "chat-user-message text-foreground" : "border border-line bg-surface text-foreground"
                    }`}>
                      {message.content}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t border-line p-3">
              <textarea ref={inputRef} aria-label="Ask Kaushik portfolio assistant a question" value={inputValue}
                onChange={event => setInputValue(event.target.value)} onKeyDown={handleInputKeyDown} rows={1}
                placeholder="Ask about projects, skills, proof..." disabled={isLoading}
                className="chat-input min-w-0 min-h-11 flex-1 resize-none rounded-xl border border-muted-foreground/55 bg-white px-3 py-2 text-sm text-body-foreground placeholder:text-muted-foreground"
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
