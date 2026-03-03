import { useState, useRef, useEffect } from 'react'
import { useChatStore } from '@/stores/useChatStore'
import { useMotherStore } from '@/stores/useMotherStore'
import { usePregnancyWeek } from '@/hooks/usePregnancyWeek'
import { generateId, getTrimesterName } from '@/lib/pregnancyUtils'
import { sendChatMessage } from '@/lib/aiClient'
import type { ChatMessage } from '@/types/chat'
import { Send, Settings, Trash2, AlertCircle, MessageCircle, X, Bot, User } from 'lucide-react'
import { motion } from 'framer-motion'

const SUGGESTED_QUESTIONS = [
  'Je normální, že cítím únavu?',
  'Mohu cvičit v těhotenství?',
  'Jaké vitamíny bych měla brát?',
  'Je bezpečné cestovat letadlem?',
  'Mohu pít kávu?',
  'Kdy cítím první kopánky?',
  'Jak poznám kontrakce?',
  'Co jíst proti nevolnosti?',
]

export function AssistantPage() {
  const messages = useChatStore((s) => s.messages)
  const apiKey = useChatStore((s) => s.apiKey)
  const apiProvider = useChatStore((s) => s.apiProvider)
  const addMessage = useChatStore((s) => s.addMessage)
  const clearHistory = useChatStore((s) => s.clearHistory)
  const setApiKey = useChatStore((s) => s.setApiKey)
  const setApiProvider = useChatStore((s) => s.setApiProvider)
  const profile = useMotherStore((s) => s.profile)
  const { currentWeek, trimester } = usePregnancyWeek()

  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [tempKey, setTempKey] = useState(apiKey)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim()
    if (!messageText || !apiKey) return

    const userMessage: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: messageText,
      timestamp: new Date().toISOString(),
    }
    addMessage(userMessage)
    setInput('')
    setLoading(true)

    try {
      const systemPrompt = buildSystemPrompt(profile, currentWeek, trimester)
      const response = await sendChatMessage(
        [...messages, userMessage],
        systemPrompt,
        apiKey,
        apiProvider
      )

      addMessage({
        id: generateId(),
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
      })
    } catch {
      addMessage({
        id: generateId(),
        role: 'assistant',
        content: 'Omlouvám se, došlo k chybě při komunikaci s AI. Zkontrolujte prosím svůj API klíč a zkuste to znovu.',
        timestamp: new Date().toISOString(),
      })
    } finally {
      setLoading(false)
    }
  }

  const saveSettings = () => {
    setApiKey(tempKey)
    setShowSettings(false)
  }

  return (
    <div className="flex flex-col h-[calc(100dvh-8rem)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">AI Asistentka</h2>
          <p className="text-xs text-gray-500">{currentWeek}. týden · {getTrimesterName(trimester)}</p>
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
          >
            <Settings className="w-5 h-5" />
          </button>
          {messages.length > 0 && (
            <button
              onClick={clearHistory}
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Settings panel */}
      {showSettings && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700 mb-3"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800 dark:text-gray-100">Nastavení AI</h3>
            <button onClick={() => setShowSettings(false)}>
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Poskytovatel</label>
              <div className="flex gap-2">
                {(['openai', 'anthropic'] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setApiProvider(p)}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium ${
                      apiProvider === p
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {p === 'openai' ? 'OpenAI' : 'Anthropic'}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">API Klíč</label>
              <input
                type="password"
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
                placeholder={apiProvider === 'openai' ? 'sk-...' : 'sk-ant-...'}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:border-primary-400 outline-none"
              />
            </div>
            <button
              onClick={saveSettings}
              className="w-full py-2 rounded-lg bg-primary-500 text-white text-sm font-medium"
            >
              Uložit
            </button>
          </div>
        </motion.div>
      )}

      {/* Disclaimer */}
      <div className="bg-amber-50 border border-amber-100 rounded-lg p-2 mb-3 flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-amber-700">
          AI asistentka nenahrazuje lékaře. Při zdravotních potížích vždy kontaktujte svého gynekologa.
        </p>
      </div>

      {/* No API key warning */}
      {!apiKey && (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center p-6">
            <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="font-bold text-gray-700 mb-1">Nastavte API klíč</h3>
            <p className="text-sm text-gray-500 mb-3">
              Pro použití AI asistentky potřebujete API klíč od OpenAI nebo Anthropic.
            </p>
            <button
              onClick={() => setShowSettings(true)}
              className="px-4 py-2 rounded-lg bg-primary-500 text-white text-sm font-medium"
            >
              Nastavit
            </button>
          </div>
        </div>
      )}

      {/* Messages */}
      {apiKey && (
        <>
          <div className="flex-1 overflow-y-auto space-y-3 mb-3">
            {messages.length === 0 && (
              <div className="text-center py-8">
                <Bot className="w-12 h-12 text-primary-300 mx-auto mb-3" />
                <p className="text-gray-500 text-sm mb-4">
                  Jsem vaše AI asistentka pro těhotenství. Zeptejte se mě na cokoliv!
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {SUGGESTED_QUESTIONS.slice(0, 4).map((q) => (
                    <button
                      key={q}
                      onClick={() => handleSend(q)}
                      className="px-3 py-1.5 bg-white border border-primary-200 rounded-full text-xs text-primary-600 hover:bg-primary-50 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-primary-600" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                    msg.role === 'user'
                      ? 'bg-primary-500 text-white rounded-br-md'
                      : 'bg-white border border-gray-100 text-gray-700 rounded-bl-md shadow-sm'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                </div>
                {msg.role === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-gray-600" />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-primary-600" />
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
              placeholder="Zeptejte se na cokoliv..."
              disabled={loading}
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-primary-400 outline-none disabled:opacity-50"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || loading}
              className="px-4 py-3 rounded-xl bg-primary-500 text-white disabled:opacity-40 transition-opacity"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </>
      )}
    </div>
  )
}

function buildSystemPrompt(
  profile: { name: string; isFirstPregnancy: boolean; multiplePregnancy: boolean; healthConditions: string[]; allergies: string[]; dietPreference: string } | null,
  currentWeek: number,
  trimester: 1 | 2 | 3
): string {
  let prompt = `Jsi laskavá a zkušená porodní asistentka s medicínským vzděláním. Jmenuješ se Anička.
Odpovídáš POUZE česky. Používáš jednoduché, srozumitelné výrazy bez zbytečného lékařského žargonu.
Pokud použiješ odborný termín, vždy ho vysvětli v závorce.

Kontext:
- Týden těhotenství: ${currentWeek}. týden
- Trimestr: ${getTrimesterName(trimester)}`

  if (profile) {
    prompt += `
- Jméno: ${profile.name}
- První těhotenství: ${profile.isFirstPregnancy ? 'ano' : 'ne'}
- Vícečetné těhotenství: ${profile.multiplePregnancy ? 'ano' : 'ne'}`
    if (profile.healthConditions.length > 0) {
      prompt += `
- Zdravotní stav: ${profile.healthConditions.join(', ')}`
    }
    if (profile.allergies.length > 0) {
      prompt += `
- Alergie: ${profile.allergies.join(', ')}`
    }
    prompt += `
- Stravování: ${profile.dietPreference === 'omnivore' ? 'bez omezení' : profile.dietPreference === 'vegetarian' ? 'vegetariánka' : 'veganka'}`
  }

  prompt += `

Pravidla:
1. Vždy odpovídej česky, přátelsky a povzbudivě
2. U závažných příznaků VŽDY doporuč návštěvu lékaře
3. Na konci každé odpovědi připomeň: "Pokud máte jakékoliv obavy, neváhejte kontaktovat svého lékaře."
4. Nikdy nedávej konkrétní diagnózy
5. Odpovědi by měly být stručné ale výstižné (max 3-4 odstavce)
6. Oslovuj uživatelku jejím jménem, pokud ho znáš`

  return prompt
}
