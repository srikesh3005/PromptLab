import { useState } from 'react'
import Toggle from '../components/Toggle'
import ThemeSelector from '../components/ThemeSelector'

type Theme = 'dark' | 'light' | 'system'

interface SettingsState {
    username: string
    defaultEnvironment: string
    openaiKey: string
    claudeKey: string
    geminiKey: string
    theme: Theme
    emailNotifications: boolean
    pushNotifications: boolean
}

export default function Settings() {
    const [settings, setSettings] = useState<SettingsState>({
        username: 'prompt-master',
        defaultEnvironment: 'Default Environment',
        openaiKey: '••••••••••••••••••••',
        claudeKey: '••••••••••••••••••••',
        geminiKey: '',
        theme: 'dark',
        emailNotifications: true,
        pushNotifications: false,
    })

    const updateSetting = <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
        setSettings((prev) => ({ ...prev, [key]: value }))
    }

    const handleSave = () => {
        // Save settings logic would go here
        console.log('Saving settings:', settings)
    }

    return (
        <div className="p-8 max-w-4xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-10">
                <h1 className="text-2xl font-semibold text-app-text-light">Settings</h1>
                <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-5 py-2.5 bg-brand-orange hover:bg-brand-orange-light text-white font-medium rounded-lg transition-colors duration-200 shadow-lg shadow-brand-orange/20"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                    Save Changes
                </button>
            </div>

            {/* General Section */}
            <section className="mb-10">
                <h2 className="text-lg font-semibold text-app-text-light mb-6">General</h2>

                <div className="space-y-5">
                    <div className="grid grid-cols-3 gap-4 items-center">
                        <label className="text-sm text-app-text">Username</label>
                        <div className="col-span-2">
                            <input
                                type="text"
                                value={settings.username}
                                onChange={(e) => updateSetting('username', e.target.value)}
                                className="w-full px-4 py-3 bg-app-input text-app-text-light rounded-lg border border-transparent focus:border-brand-orange focus:ring-1 focus:ring-brand-orange focus:outline-none transition-all duration-200"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 items-center">
                        <label className="text-sm text-app-text">Default Environment</label>
                        <div className="col-span-2 relative">
                            <select
                                value={settings.defaultEnvironment}
                                onChange={(e) => updateSetting('defaultEnvironment', e.target.value)}
                                className="w-full px-4 py-3 bg-app-input text-app-text-light rounded-lg border border-transparent focus:border-brand-orange focus:ring-1 focus:ring-brand-orange focus:outline-none appearance-none cursor-pointer transition-all duration-200"
                            >
                                <option value="Default Environment">Default Environment</option>
                                <option value="Development">Development</option>
                                <option value="Staging">Staging</option>
                                <option value="Production">Production</option>
                            </select>
                            <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-app-text pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                            </svg>
                        </div>
                    </div>
                </div>
            </section>

            {/* API Keys Section */}
            <section className="mb-10">
                <h2 className="text-lg font-semibold text-app-text-light mb-6">API Keys</h2>

                <div className="space-y-5">
                    <div className="grid grid-cols-3 gap-4 items-center">
                        <label className="text-sm text-app-text">OpenAI API Key</label>
                        <div className="col-span-2">
                            <input
                                type="password"
                                value={settings.openaiKey}
                                onChange={(e) => updateSetting('openaiKey', e.target.value)}
                                className="w-full px-4 py-3 bg-app-input text-app-text-light rounded-lg border border-transparent focus:border-brand-orange focus:ring-1 focus:ring-brand-orange focus:outline-none transition-all duration-200"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 items-center">
                        <label className="text-sm text-app-text">Claude API Key</label>
                        <div className="col-span-2">
                            <input
                                type="password"
                                value={settings.claudeKey}
                                onChange={(e) => updateSetting('claudeKey', e.target.value)}
                                className="w-full px-4 py-3 bg-app-input text-app-text-light rounded-lg border border-transparent focus:border-brand-orange focus:ring-1 focus:ring-brand-orange focus:outline-none transition-all duration-200"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 items-center">
                        <label className="text-sm text-app-text">Gemini API Key</label>
                        <div className="col-span-2">
                            <input
                                type="text"
                                value={settings.geminiKey}
                                onChange={(e) => updateSetting('geminiKey', e.target.value)}
                                placeholder="Enter your Gemini API Key"
                                className="w-full px-4 py-3 bg-app-input text-app-text-light placeholder-app-text rounded-lg border border-transparent focus:border-brand-orange focus:ring-1 focus:ring-brand-orange focus:outline-none transition-all duration-200"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Theme Section */}
            <section className="mb-10">
                <h2 className="text-lg font-semibold text-app-text-light mb-6">Theme</h2>

                <div className="grid grid-cols-3 gap-4 items-center">
                    <label className="text-sm text-app-text">Appearance</label>
                    <div className="col-span-2">
                        <ThemeSelector
                            value={settings.theme}
                            onChange={(theme) => updateSetting('theme', theme)}
                        />
                    </div>
                </div>
            </section>

            {/* Notifications Section */}
            <section>
                <h2 className="text-lg font-semibold text-app-text-light mb-6">Notifications</h2>

                <div className="space-y-5">
                    <div className="grid grid-cols-3 gap-4 items-center">
                        <div>
                            <label className="text-sm text-app-text block">Email Notifications</label>
                            <span className="text-xs text-app-text/70">Receive updates on experiments and usage.</span>
                        </div>
                        <div className="col-span-2">
                            <Toggle
                                enabled={settings.emailNotifications}
                                onChange={(enabled) => updateSetting('emailNotifications', enabled)}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 items-center">
                        <div>
                            <label className="text-sm text-app-text block">Push Notifications</label>
                            <span className="text-xs text-app-text/70">Get notified in-app when runs complete.</span>
                        </div>
                        <div className="col-span-2">
                            <Toggle
                                enabled={settings.pushNotifications}
                                onChange={(enabled) => updateSetting('pushNotifications', enabled)}
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
