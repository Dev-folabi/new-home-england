'use client'

import { motion } from 'framer-motion'
import { Settings, Bell, Mail, Calendar, DollarSign, Users, FileText, Palette } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/store/appStore'

export default function SettingsPage() {
  const { addToast } = useAppStore()

  const handleSave = () => {
    addToast({
      type: 'success',
      title: 'Settings Saved',
      message: 'Your preferences have been updated (Demo mode)'
    })
  }

  const settingSections = [
    {
      icon: Bell,
      title: 'Notifications',
      description: 'Configure email and in-app notification preferences',
      settings: [
        { label: 'New lead notifications', type: 'toggle', defaultChecked: true },
        { label: 'Deadline reminders', type: 'toggle', defaultChecked: true },
        { label: 'Weekly pipeline summary', type: 'toggle', defaultChecked: false }
      ]
    },
    {
      icon: Mail,
      title: 'Email Templates',
      description: 'Customize automated email sequences and templates',
      settings: [
        { label: 'Welcome sequence', type: 'link' },
        { label: 'Follow-up templates', type: 'link' },
        { label: 'Renewal reminders', type: 'link' }
      ]
    },
    {
      icon: Calendar,
      title: 'Editorial Calendar',
      description: 'Manage issue dates, themes, and deadlines',
      settings: [
        { label: 'Default ad close lead time', type: 'input', placeholder: '21 days' },
        { label: 'Material deadline buffer', type: 'input', placeholder: '14 days' }
      ]
    },
    {
      icon: DollarSign,
      title: 'Pricing & Packages',
      description: 'Configure advertising packages and pricing tiers',
      settings: [
        { label: 'Manage packages', type: 'link' },
        { label: 'Discount rules', type: 'link' },
        { label: 'Custom quote settings', type: 'link' }
      ]
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-8">
        <h1 className="text-2xl font-serif text-charcoal">Settings</h1>
        <p className="text-text-muted mt-1">Manage your publisher dashboard preferences</p>
      </div>

      <div className="grid gap-6">
        {settingSections.map((section, index) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl border border-border p-6"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 rounded-lg bg-forest-pale flex items-center justify-center">
                <section.icon className="w-5 h-5 text-forest" />
              </div>
              <div>
                <h2 className="font-semibold text-charcoal">{section.title}</h2>
                <p className="text-sm text-text-muted">{section.description}</p>
              </div>
            </div>

            <div className="space-y-4 pl-14">
              {section.settings.map((setting) => (
                <div key={setting.label} className="flex items-center justify-between py-2">
                  <span className="text-sm text-charcoal">{setting.label}</span>
                  {setting.type === 'toggle' && (
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        defaultChecked={setting.defaultChecked}
                        className="sr-only peer" 
                      />
                      <div className="w-11 h-6 bg-warm-gray peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-forest/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-forest" />
                    </label>
                  )}
                  {setting.type === 'input' && (
                    <Input 
                      placeholder={setting.placeholder}
                      className="w-32 text-right"
                    />
                  )}
                  {setting.type === 'link' && (
                    <Button variant="ghost" size="sm" className="text-forest hover:text-forest-dark">
                      Configure
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Integration Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl border border-border p-6"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 rounded-lg bg-gold-pale flex items-center justify-center">
              <Palette className="w-5 h-5 text-gold" />
            </div>
            <div>
              <h2 className="font-semibold text-charcoal">Integrations</h2>
              <p className="text-sm text-text-muted">Connect external services and tools</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pl-14">
            {[
              { name: 'Mailchimp', status: 'connected', color: 'bg-success' },
              { name: 'Stripe', status: 'not connected', color: 'bg-warm-gray' },
              { name: 'Google Analytics', status: 'connected', color: 'bg-success' }
            ].map((integration) => (
              <div key={integration.name} className="p-4 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-charcoal">{integration.name}</span>
                  <span className={`w-2 h-2 rounded-full ${integration.color}`} />
                </div>
                <p className="text-xs text-text-muted capitalize">{integration.status}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mt-8 flex justify-end">
        <Button onClick={handleSave} className="bg-forest hover:bg-forest-dark text-white">
          Save Changes
        </Button>
      </div>
    </motion.div>
  )
}
