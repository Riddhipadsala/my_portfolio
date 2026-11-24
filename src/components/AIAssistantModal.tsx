import { useState, useRef, useEffect } from 'react'

interface Message {
  id: string
  sender: 'bot' | 'user'
  text: string
  timestamp: string
}

export default function AIAssistantModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [inputQuery, setInputQuery] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: "👋 Hi! I am Riddhi's AI Assistant. Ask me anything about Riddhi Padsala's experience, skills, projects (Spencart, HireChef, Akshardham), or resume!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ])
  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) {
      scrollToBottom()
    }
  }, [messages, isOpen])

  const quickQuestions = [
    'What are Riddhi\'s core skills?',
    'Tell me about Spencart project',
    'Tell me about HireChef platform',
    'Tell me about Akshardham project',
    'What is Riddhi\'s work experience?',
    'How can I contact Riddhi?',
  ]

  const getBotResponse = (query: string): string => {
    const q = query.toLowerCase()

    if (q.includes('skill') || q.includes('stack') || q.includes('technolog')) {
      return "Riddhi Padsala specializes in Full Stack Web Development with Laravel, PHP, React.js, Node.js, Express, MySQL, Supabase, TypeScript, Tailwind CSS, and RESTful APIs."
    }
    if (q.includes('spencart') || q.includes('e-commerce') || q.includes('b2b')) {
      return "Spencart is an online shopping platform for both wholesale business buyers (B2B) and individual retail shoppers (B2C), with fast product ordering and an all-in-one admin dashboard to manage products, customers, and orders."
    }
    if (q.includes('hirechef') || q.includes('chef') || q.includes('stripe')) {
      return "HireChef is a chef booking marketplace where families and hosts can hire professional chefs for home events—featuring separate portals for Customers, Chefs, and Admins, secure Stripe payments, and a 24/7 AI chat helper."
    }
    if (q.includes('akshardham') || q.includes('crowd') || q.includes('donation') || q.includes('temple')) {
      return "The Akshardham Management System helps temple visitors check whether a particular day is crowded or peaceful, shop online for religious books and devotional items, and make secure online donations—all through an easy-to-use portal."
    }
    if (q.includes('experience') || q.includes('work') || q.includes('company') || q.includes('job')) {
      return "Riddhi has worked as a Laravel Full Stack Developer at Orpol Infotech (May 2026 – Present) and as an Intern + Employee at PlanicsDev Infotech LLP (Sep 2025 – Apr 2026)."
    }
    if (q.includes('education') || q.includes('college') || q.includes('bca') || q.includes('gpa')) {
      return "Riddhi completed a Bachelor of Computer Application (BCA) at Sutex Bank College Of Computer Application & Science with an outstanding CGPA of 8.6+!"
    }
    if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire')) {
      return "You can reach Riddhi directly via Email: riddhipadsala52@gmail.com, Phone: +91 84900 08540, or LinkedIn: linkedin.com/in/riddhi-padsala-67601b2ab. Located in Surat, Gujarat!"
    }
    if (q.includes('resume') || q.includes('cv') || q.includes('download')) {
      return "You can download Riddhi's official CV directly from the Resume section or Hero section button!"
    }

    return "Riddhi Padsala is a skilled Full Stack Laravel Developer based in Surat, Gujarat, experienced in Laravel RESTful APIs, React.js, Node.js, and MySQL. Feel free to ask about her projects or contact details!"
  }

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputQuery
    if (!text.trim()) return

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages((prev) => [...prev, userMsg])
    if (!textToSend) setInputQuery('')

    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: getBotResponse(text),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
      setMessages((prev) => [...prev, botMsg])
    }, 400)
  }

  return (
    <>
      {/* Floating Bottom Right Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-600 text-slate-950 shadow-2xl shadow-cyan-500/40 transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none"
        aria-label="Toggle AI Assistant Chat"
        title="Chat with Riddhi's AI Assistant"
      >
        {isOpen ? (
          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <div className="relative">
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5 sm:h-3 sm:w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-emerald-400"></span>
            </span>
            <svg className="w-6 h-6 sm:w-7 sm:h-7 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M15.75 3v1.5M3 8.25h18M3 15.75h18M8.25 21v-1.5M15.75 21v-1.5M12 9a3 3 0 100 6 3 3 0 000-6z" />
            </svg>
          </div>
        )}
      </button>

      {/* Floating AI Chat Assistant Window */}
      {isOpen && (
        <div className="fixed bottom-20 sm:bottom-24 right-3 left-3 sm:left-auto sm:right-6 z-50 sm:w-96 max-h-[82vh] flex flex-col rounded-3xl border border-cyan-500/30 bg-slate-950/95 p-4 sm:p-5 shadow-2xl shadow-cyan-950/60 backdrop-blur-2xl animate-in fade-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950 font-black text-xs shadow-md shadow-cyan-500/20 shrink-0">
                AI
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-white tracking-tight flex items-center gap-2">
                  <span>Riddhi AI Assistant</span>
                  <span className="rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 text-[9px] font-bold text-emerald-400">
                    Online
                  </span>
                </h3>
                <p className="text-[10px] text-cyan-400 font-medium">Full Stack Portfolio System</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages Body */}
          <div className="my-3 flex-1 min-h-[160px] max-h-[280px] overflow-y-auto pr-1 space-y-3 scrollbar-thin scrollbar-thumb-slate-800">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs font-normal leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-semibold shadow-md shadow-cyan-500/10'
                      : 'bg-slate-900 border border-slate-800 text-slate-200 shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-1 text-[9px] text-slate-500">{msg.timestamp}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Chips */}
          <div className="mb-3 flex flex-wrap gap-1.5 pt-1 shrink-0">
            {quickQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="rounded-full border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-[10px] font-medium text-cyan-300 hover:border-cyan-500/40 hover:bg-slate-850 hover:text-white transition-all text-left truncate max-w-full"
              >
                💡 {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSend()
            }}
            className="flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask AI assistant..."
              className="flex-1 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-500/20"
            />
            <button
              type="submit"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition-colors shadow-md shadow-cyan-500/20"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L32 12M12 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  )
}
