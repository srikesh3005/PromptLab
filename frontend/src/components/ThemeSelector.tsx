type Theme = 'dark' | 'light' | 'system'

interface ThemeSelectorProps {
    value: Theme
    onChange: (theme: Theme) => void
}

const themes: { value: Theme; label: string }[] = [
    { value: 'dark', label: 'Dark' },
    { value: 'light', label: 'Light' },
    { value: 'system', label: 'System' },
]

export default function ThemeSelector({ value, onChange }: ThemeSelectorProps) {
    return (
        <div className="flex gap-2">
            {themes.map((theme) => (
                <button
                    key={theme.value}
                    onClick={() => onChange(theme.value)}
                    className={`px-8 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${value === theme.value
                            ? 'bg-app-card text-app-text-light border-2 border-brand-orange'
                            : 'bg-app-input text-app-text border-2 border-transparent hover:bg-app-card hover:text-app-text-light'
                        }`}
                >
                    {theme.label}
                </button>
            ))}
        </div>
    )
}
