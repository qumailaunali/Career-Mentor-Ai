import { useEffect, useRef, useState } from 'react';

function MessageBubble({ message }) {
  const isUser = message.role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-message-slide-in`}>
      <div
        className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-6 shadow-lg ${
          isUser
            ? 'bg-blue-500/80 text-white'
            : 'border border-white/10 bg-purple-500/20 text-slate-100'
        }`}
      >
        <p>{message.text}</p>
        <p className="mt-1 text-xs opacity-60">
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="rounded-3xl border border-white/10 bg-purple-500/20 px-4 py-3 text-sm text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-flex h-1.5 w-1.5 animate-bounce rounded-full bg-purple-300" />
          <span className="inline-flex h-1.5 w-1.5 animate-bounce rounded-full bg-purple-300" style={{ animationDelay: '0.2s' }} />
          <span className="inline-flex h-1.5 w-1.5 animate-bounce rounded-full bg-purple-300" style={{ animationDelay: '0.4s' }} />
        </span>
      </div>
    </div>
  );
}

export default function SidebarChat({ messages, loading, track, onReset, onSendMessage, isWaitingForResponse }) {
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isWaitingForResponse]);

  const handleSendMessage = async () => {
    if (!input.trim() || isSending || isWaitingForResponse) return;

    setIsSending(true);
    await onSendMessage(input);
    setInput('');
    setIsSending(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <aside className="flex min-h-[360px] flex-col rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(2,6,23,1))] p-4 shadow-2xl shadow-slate-950/30 backdrop-blur sm:p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-sky-300/80">Mentor Chat</p>
          <h2 className="mt-1 text-xl font-semibold text-white">
            {track === 'startup' ? 'Startup Coach' : 'Career Mentor'}
          </h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-white/10 px-3 py-2 text-xs text-slate-200 transition hover:bg-white/10"
        >
          New Chat
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto pr-1">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isWaitingForResponse && <TypingIndicator />}

        {loading && (
          <div className="flex justify-start">
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-sky-300" />
                Analyzing your profile...
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask me anything about your career or startup..."
          className="flex-1 resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-slate-400 focus:border-purple-400/50 focus:outline-none focus:ring-1 focus:ring-purple-400/30"
          rows="2"
          disabled={isSending || isWaitingForResponse}
        />
        <button
          onClick={handleSendMessage}
          disabled={!input.trim() || isSending || isWaitingForResponse}
          className="rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 text-sm font-semibold text-white transition disabled:opacity-50 disabled:cursor-not-allowed hover:from-purple-600 hover:to-blue-600"
        >
          {isSending ? '...' : 'Send'}
        </button>
      </div>
    </aside>
  );
}