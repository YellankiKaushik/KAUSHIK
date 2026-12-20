import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { assistantStarters } from "@/data/assistantStarters";
import type { ChatCitation } from "@/utils/portfolioChatbotEngine";
import { analyticsConsentEpoch, trackEvent } from "@/utils/analytics";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
  citations?: ChatCitation[];
  followUp?: string;
};

type QuestionSource = "starter" | "manual";

const initialAssistantMessage =
  "Hi, I'm Kaushik's portfolio assistant. I help recruiters review verified portfolio information about his AI systems, projects, skills, experience, challenge participation, technology events, writing, and contact links.";
function trackCitation(route: string, close: () => void) {
  const segment = route.split(/[/?#]/)[1];
  const destination = ["project", "event", "experience", "newsletter", "writing"].includes(segment) ? segment
    : segment === "challenges" ? "challenge" : "section";
  trackEvent("chatbot_citation_click", { destination });
  close();
}

// Link only application-generated portfolio routes. Visitor text is always plain text.
function citedAnswer(text: string, close: () => void) {
  const citation = /(?:^|(?<=[\s(]))(?:Read |Source: )?(\/(?:project\/[a-z0-9-]+|event\/[a-z0-9-]+|challenges\/[a-z0-9-]+|experience(?:\/[a-z0-9-]+)?|projects|events|newsletter(?:\/[a-z0-9-]+)?|writing|(?=#))(?:#[a-z0-9-]+)?)(?=$|[\s.,;)])/g;
  const fragments = [];
  let offset = 0;
  for (const match of text.matchAll(citation)) {
    fragments.push(text.slice(offset, match.index));
    fragments.push(<Link key={match.index} to={match[1]} className="underline underline-offset-2" onClick={() => trackCitation(match[1], close)}>{match[0]}</Link>);
    offset = match.index + match[0].length;
  }
  return [...fragments, text.slice(offset)];
}

const transcriptLimit = 25;
const loadAnswers = () => import("@/utils/portfolioChatbotEngine");

const createMessage = (
  role: ChatMessage["role"],
  content: string
): ChatMessage => ({
  id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  role,
  content,
});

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
    const trimmedPrompt = prompt.trim().slice(0, 1000);
    if (!trimmedPrompt || pendingRequest.current) return;
    const consentAtPrompt = analyticsConsentEpoch();

    const userMessage = createMessage("user", trimmedPrompt);
    const controller = new AbortController();
    pendingRequest.current = controller;
    setIsLoading(true);
    const engine = await loadAnswers().catch(() => null);
    if (pendingRequest.current !== controller) return;
    if (!engine) {
      setMessages(current => [...current, createMessage("assistant", "The assistant could not load. Reload this page to try again.")].slice(-transcriptLimit));
      pendingRequest.current = null;
      setIsLoading(false);
      return;
    }
    const previousContextId = contextId.current;
    let localResult: ReturnType<typeof engine.getPortfolioAnswer>;
    try {
      localResult = engine.getPortfolioAnswer(trimmedPrompt, previousContextId, priorId.current);
    } catch {
      setMessages(current => [...current, createMessage("assistant", "I couldn't answer that question. Please try again or explore the published portfolio pages.")].slice(-transcriptLimit));
      pendingRequest.current = null;
      setIsLoading(false);
      return;
    }
    if (localResult.priorContextId) priorId.current = localResult.priorContextId;
    else if (localResult.contextId !== previousContextId) priorId.current = localResult.contextId ? previousContextId : undefined;
    contextId.current = localResult.contextId;
    const assistantMessage: ChatMessage = { ...createMessage("assistant", localResult.content),
      citations: engine.answerCitations(localResult),
      followUp: localResult.contextId?.startsWith("project:") ? "What is its architecture?" : undefined,
    };

    setMessages((currentMessages) => [
      ...currentMessages,
      userMessage,
      assistantMessage,
    ].slice(-transcriptLimit));
    setInputValue("");

    if (consentAtPrompt !== undefined && consentAtPrompt === analyticsConsentEpoch()) {
      if (questionSource === "starter") {
        trackEvent(getStarterEventName(localResult.category, starterIndex), {
          starter_index: starterIndex,
          question_category: localResult.category,
        });
      }
      trackEvent("chatbot_question_submitted", {
        question_source: questionSource,
        question_category: localResult.category,
        uses_ai: false,
      });
      trackEvent("chatbot_answer_returned", { answer_source: "local_only", question_category: localResult.category, uses_ai: false });
    }
    pendingRequest.current = null;
    setIsLoading(false);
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
    trackEvent("chatbot_reset");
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
    <div className="chat-widget" data-clarity-mask="true" ref={widgetRef} onKeyDown={event => {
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
                <p className="text-sm text-body-foreground">Answers use public portfolio records. Your questions stay in this tab.</p>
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
                      {Boolean(message.citations?.length) && <ul aria-label="Public sources" className="mt-2 space-y-1 border-t border-line pt-2">
                        {message.citations?.map(({ route, label }) => <li key={route}>
                          <Link to={route} onClick={() => trackCitation(route, closeChatbot)} className="inline-flex min-h-8 items-center underline underline-offset-2">{label}</Link>
                        </li>)}
                      </ul>}
                      {message.followUp && message === messages.at(-1) && <button type="button" disabled={isLoading}
                        onClick={() => void addUserPrompt(message.followUp!)} className="mt-2 min-h-11 text-left underline underline-offset-2">
                        Ask next: {message.followUp}
                      </button>}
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
