import { useState, type ChangeEvent, type FormEvent } from 'react';
import { BRAND } from '../../constants/brand';
import './Contact.scss';

interface ContactFormData {
    name: string;
    reason: string;
    message: string;
}

const Contact = () => {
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
        const text = [
            `Hola, soy ${formData.name.trim()}.`,
            `Motivo/modalidad: ${formData.reason}.`,
            `Mensaje: ${formData.message.trim()}`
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
                    <p className="editorial-eyebrow">Hablemos</p>
                    <h2 id="contact-title">Contame tu idea</h2>
                    <p>Escribime por WhatsApp y conversamos sobre tu proyecto.</p>
                </header>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <label>
                        <span>Nombre</span>
                        <input
                            autoComplete="name"
                            name="name"
                            onChange={handleChange}
                            required
                            value={formData.name}
                        />
                    </label>
                    <label>
                        <span>Motivo / Modalidad</span>
                        <select name="reason" onChange={handleChange} required value={formData.reason}>
                            <option value="" disabled>Elegí una opción</option>
                            <option value="Talle estándar con ajuste de calce">Talle estándar con ajuste de calce</option>
                            <option value="A medida">A medida</option>
                            <option value="Diseño único a medida">Diseño único a medida</option>
                            <option value="Consulta general">Consulta general</option>
                        </select>
                    </label>
                    <label>
                        <span>Mensaje</span>
                        <textarea
                            name="message"
                            onChange={handleChange}
                            required
                            rows={5}
                            value={formData.message}
                        />
                    </label>
                    <button className="contact-form__submit" type="submit">
                        Continuar por WhatsApp
                        <i className="bi bi-whatsapp" aria-hidden="true" />
                    </button>
                </form>

                <div className="contact-email">
                    <span>También podés escribirme</span>
                    <a href={`mailto:${BRAND.contactEmail}`}>{BRAND.contactEmail}</a>
                    <button type="button" onClick={handleCopyEmail}>
                        <i className={`bi ${copyStatus === 'copied' ? 'bi-check2' : 'bi-copy'}`} aria-hidden="true" />
                        {copyStatus === 'copied' ? 'Copiado' : 'Copiar correo'}
                    </button>
                    {copyStatus === 'error' && (
                        <p role="status">No se pudo copiar. Podés seleccionar y copiar el correo manualmente.</p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Contact;
