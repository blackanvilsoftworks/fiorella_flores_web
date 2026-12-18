import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './LanguageSelector.scss';

const languages = [
    { code: 'es', label: 'Español', shortCode: 'ES' },
    { code: 'en-GB', label: 'English (UK)', shortCode: 'EN' },
    { code: 'fr', label: 'Français', shortCode: 'FR' },
    { code: 'ru', label: 'Русский', shortCode: 'RU' }
] as const;

const LanguageSelector = () => {
    const { i18n, t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const selectorRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const activeLanguage = languages.find(
        ({ code }) => code.toLowerCase() === (i18n.resolvedLanguage ?? i18n.language).toLowerCase()
    ) ?? languages[0];

    useEffect(() => {
        if (!isOpen) return;

        const handlePointerDown = (event: PointerEvent) => {
            if (event.target instanceof Node && !selectorRef.current?.contains(event.target)) {
                setIsOpen(false);
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
                triggerRef.current?.focus();
            }
        };

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    return (
        <div className="language-selector" ref={selectorRef}>
            <button
                ref={triggerRef}
                className="language-selector__trigger"
                type="button"
                aria-label={t('language.current', { language: activeLanguage.label })}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((open) => !open)}
            >
                <span>{activeLanguage.shortCode}</span>
                <span className="language-selector__indicator" aria-hidden="true">▾</span>
            </button>
            {isOpen && (
                <ul className="language-selector__menu" role="listbox" aria-label={t('language.select')}>
                    {languages.map(({ code, label, shortCode }) => (
                        <li key={code} role="presentation">
                            <button
                                className="language-selector__option"
                                type="button"
                                role="option"
                                aria-selected={activeLanguage.code === code}
                                onClick={() => {
                                    void i18n.changeLanguage(code);
                                    setIsOpen(false);
                                }}
                            >
                                <span>{label}</span>
                                <span className="language-selector__option-code">{shortCode}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default LanguageSelector;
