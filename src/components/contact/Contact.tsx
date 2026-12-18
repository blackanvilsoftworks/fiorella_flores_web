import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { BRAND } from '../../constants/brand';
import './Contact.scss';

interface ContactFormData {
    name: string;
    reason: string;
    message: string;
}

const Contact = () => {
    const { i18n, t } = useTranslation('home');
    const [formData, setFormData] = useState<ContactFormData>({
        name: '',
        reason: '',
        message: ''
    });
    const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

    const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = event.currentTarget;
        setFormData((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const messageLanguage = i18n.resolvedLanguage === 'es' ? 'es' : 'en-GB';
        const messageT = i18n.getFixedT(messageLanguage, 'home');
        const text = [
            `${messageT('contact.name')}: ${formData.name.trim()}.`,
            `${messageT('contact.reason')}: ${messageT(`contact.${formData.reason}`)}.`,
            `${messageT('contact.message')}: ${formData.message.trim()}`
        ].join('\n');

        window.open(
            `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`,
            '_blank',
            'noopener,noreferrer'
        );
    };

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(BRAND.contactEmail);
            setCopyStatus('copied');
        } catch {
            setCopyStatus('error');
        }
    };

    return (
        <section className="contact-section" id="contacto" aria-labelledby="contact-title">
            <div className="contact-section__inner">
                <header>
                    <p className="editorial-eyebrow">{t('contact.eyebrow')}</p>
                    <h2 id="contact-title">{t('contact.title')}</h2>
                    <p>{t('contact.intro')}</p>
                </header>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <label>
                        <span>{t('contact.name')}</span>
                        <input
                            autoComplete="name"
                            name="name"
                            onChange={handleChange}
                            placeholder={t('contact.namePlaceholder')}
                            required
                            value={formData.name}
                        />
                    </label>
                    <label>
                        <span>{t('contact.reason')}</span>
                        <select name="reason" onChange={handleChange} required value={formData.reason}>
                            <option value="" disabled>{t('contact.choose')}</option>
                            <option value="standard">{t('contact.standard')}</option>
                            <option value="madeToMeasure">{t('contact.madeToMeasure')}</option>
                            <option value="customDesign">{t('contact.customDesign')}</option>
                            <option value="general">{t('contact.general')}</option>
                        </select>
                    </label>
                    <label>
                        <span>{t('contact.message')}</span>
                        <textarea
                            name="message"
                            onChange={handleChange}
                            placeholder={t('contact.messagePlaceholder')}
                            required
                            rows={5}
                            value={formData.message}
                        />
                    </label>
                    <button className="contact-form__submit" type="submit">
                        {t('contact.submit')}
                        <i className="bi bi-whatsapp" aria-hidden="true" />
                    </button>
                </form>

                <div className="contact-email">
                    <span>{t('contact.emailIntro')}</span>
                    <a href={`mailto:${BRAND.contactEmail}`}>{BRAND.contactEmail}</a>
                    <button type="button" onClick={handleCopyEmail}>
                        <i className={`bi ${copyStatus === 'copied' ? 'bi-check2' : 'bi-copy'}`} aria-hidden="true" />
                        {copyStatus === 'copied' ? t('labels.copied', { ns: 'common' }) : t('labels.copyEmail', { ns: 'common' })}
                    </button>
                    {copyStatus === 'error' && (
                        <p role="status">{t('labels.copyError', { ns: 'common' })}</p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Contact;
