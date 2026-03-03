import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ChatMessage } from '@/types/chat'

interface ChatState {
  messages: ChatMessage[]
  apiKey: string
  apiProvider: 'openai' | 'anthropic'
  addMessage: (message: ChatMessage) => void
  clearHistory: () => void
  setApiKey: (key: string) => void
  setApiProvider: (provider: 'openai' | 'anthropic') => void
}

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      messages: [],
      apiKey: '',
      apiProvider: 'openai',
      addMessage: (message) =>
        set((state) => ({ messages: [...state.messages, message] })),
      clearHistory: () => set({ messages: [] }),
      setApiKey: (apiKey) => set({ apiKey }),
      setApiProvider: (apiProvider) => set({ apiProvider }),
    }),
    { name: 'pregnant-ai-chat' }
  )
)
