import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BRAND } from '../../../constants/brand';
import './WhatsAppWidget.scss';

const faqIndexes = [0, 1, 2, 3] as const;

const WhatsAppWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeFaq, setActiveFaq] = useState<number | null>(null);
    const { i18n, t } = useTranslation();
    const messageLanguage = i18n.resolvedLanguage === 'es' ? 'es' : 'en-GB';
    const messageT = i18n.getFixedT(messageLanguage, 'common');

    return (
        <aside className="whatsapp-widget" aria-label={t('whatsapp.ariaLabel')}>
            {isOpen && (
                <section className="whatsapp-widget__panel" aria-labelledby="whatsapp-widget-title">
                    <header className="whatsapp-widget__header">
                        <div>
                            <p className="editorial-eyebrow">{BRAND.brandName}</p>
                            <h2 id="whatsapp-widget-title">{t('whatsapp.title')}</h2>
                        </div>
                        <button
                            className="whatsapp-widget__close"
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label={t('whatsapp.closeQuestions')}
                        >
                            <i className="bi bi-x-lg" aria-hidden="true" />
                        </button>
                    </header>
                    <div className="whatsapp-widget__questions">
                        {faqIndexes.map((index) => (
                            <div className="whatsapp-widget__item" key={index}>
                                <button
                                    className="whatsapp-widget__question"
                                    type="button"
                                    aria-expanded={activeFaq === index}
                                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                                >
                                    <span>{t(`whatsapp.faqs.${index}.question`)}</span>
                                    <i className={`bi ${activeFaq === index ? 'bi-dash' : 'bi-plus'}`} aria-hidden="true" />
                                </button>
                                {activeFaq === index && (
                                    <div className="whatsapp-widget__answer">
                                        <p>{t(`whatsapp.faqs.${index}.answer`, { shippingUsd: BRAND.pricing.gbaShippingUsd })}</p>
                                        <a
                                            href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(messageT(`whatsapp.faqs.${index}.message`))}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {t('whatsapp.ask')}
                                            <i className="bi bi-arrow-up-right" aria-hidden="true" />
                                        </a>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}
            <button
                className="whatsapp-widget__trigger"
                type="button"
                aria-expanded={isOpen}
                aria-label={isOpen ? t('whatsapp.close') : t('whatsapp.open')}
                onClick={() => setIsOpen((open) => !open)}
            >
                <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-whatsapp'}`} aria-hidden="true" />
            </button>
        </aside>
    );
};

export default WhatsAppWidget;
