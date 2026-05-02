import { create } from 'zustand'
import type { Lead, Toast, AutomationSequence, FormData } from '@/lib/types'
import { leads as initialLeads, sequences as initialSequences } from '@/lib/mockData'

interface AppState {
  // Leads
  leads: Lead[]
  addLead: (lead: Lead) => void
  updateLeadStatus: (id: string, status: Lead['status']) => void

  // Form
  formData: Partial<FormData>
  updateFormStep: (step: keyof FormData, data: FormData[keyof FormData]) => void
  resetForm: () => void
  currentStep: number
  setCurrentStep: (step: number) => void

  // UI
  toasts: Toast[]
  addToast: (toast: Omit<Toast, 'id'>) => void
  removeToast: (id: string) => void

  // Automation
  sequences: AutomationSequence[]
  toggleSequence: (id: string) => void

  // Media Kit
  mediaKitSubmitted: boolean
  setMediaKitSubmitted: (value: boolean) => void
}

export const useAppStore = create<AppState>((set) => ({
  // Leads
  leads: initialLeads,
  addLead: (lead) =>
    set((state) => ({
      leads: [lead, ...state.leads]
    })),
  updateLeadStatus: (id, status) =>
    set((state) => ({
      leads: state.leads.map((lead) =>
        lead.id === id ? { ...lead, status } : lead
      )
    })),

  // Form
  formData: {},
  updateFormStep: (step, data) =>
    set((state) => ({
      formData: {
        ...state.formData,
        [step]: data
      }
    })),
  resetForm: () =>
    set({
      formData: {},
      currentStep: 1
    }),
  currentStep: 1,
  setCurrentStep: (step) => set({ currentStep: step }),

  // UI
  toasts: [],
  addToast: (toast) =>
    set((state) => ({
      toasts: [
        ...state.toasts,
        { ...toast, id: `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}` }
      ]
    })),
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id)
    })),

  // Automation
  sequences: initialSequences,
  toggleSequence: (id) =>
    set((state) => ({
      sequences: state.sequences.map((seq) =>
        seq.id === id
          ? { ...seq, status: seq.status === 'active' ? 'paused' : 'active' }
          : seq
      )
    })),

  // Media Kit
  mediaKitSubmitted: false,
  setMediaKitSubmitted: (value) => set({ mediaKitSubmitted: value })
}))
