import { useState } from 'react';
import { BRAND } from '../../../constants/brand';
import './WhatsAppWidget.scss';

const faqs = [
    {
        question: '¿Cuánto demora la confección?',
        answer: 'Los plazos aproximados son 15 días para talle estándar, 21 para una prenda a medida y 40 para un diseño único a medida. Corren desde el primer pago.',
        message: 'Hola, quisiera consultar por los plazos de confección.'
    },
    {
        question: '¿Cómo se realizan los pagos?',
        answer: 'Los precios se expresan en USD. También podés pagar en ARS al dólar oficial venta del día de cada cuota, o en efectivo en GBA.',
        message: 'Hola, quisiera consultar por las modalidades de pago en USD y ARS.'
    },
    {
        question: '¿Cómo funcionan los envíos?',
        answer: `El envío dentro de GBA, incluido CABA, cuesta USD ${BRAND.pricing.gbaShippingUsd}. Para otras zonas coordinamos por WhatsApp.`,
        message: 'Hola, quisiera coordinar un envío y consultar el costo para mi zona.'
    },
    {
        question: '¿Qué modalidades de confección hay?',
        answer: 'Podés elegir talle estándar con ajuste de calce, confección a medida o un diseño único a medida con una etapa previa de diseño.',
        message: 'Hola, quisiera que me orienten para elegir una modalidad de confección.'
    }
];

const WhatsAppWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeFaq, setActiveFaq] = useState<number | null>(null);

    return (
        <aside className="whatsapp-widget" aria-label="Consultas por WhatsApp">
            {isOpen && (
                <section className="whatsapp-widget__panel" aria-labelledby="whatsapp-widget-title">
                    <header className="whatsapp-widget__header">
                        <div>
                            <p className="editorial-eyebrow">Fiorella Designs</p>
                            <h2 id="whatsapp-widget-title">¿En qué podemos ayudarte?</h2>
                        </div>
                        <button
                            className="whatsapp-widget__close"
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Cerrar preguntas frecuentes"
                        >
                            <i className="bi bi-x-lg" aria-hidden="true" />
                        </button>
                    </header>
                    <div className="whatsapp-widget__questions">
                        {faqs.map((faq, index) => (
                            <div className="whatsapp-widget__item" key={faq.question}>
                                <button
                                    className="whatsapp-widget__question"
                                    type="button"
                                    aria-expanded={activeFaq === index}
                                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                                >
                                    <span>{faq.question}</span>
                                    <i className={`bi ${activeFaq === index ? 'bi-dash' : 'bi-plus'}`} aria-hidden="true" />
                                </button>
                                {activeFaq === index && (
                                    <div className="whatsapp-widget__answer">
                                        <p>{faq.answer}</p>
                                        <a
                                            href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(faq.message)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Consultar por WhatsApp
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
                aria-label={isOpen ? 'Cerrar consultas por WhatsApp' : 'Abrir consultas por WhatsApp'}
                onClick={() => setIsOpen((open) => !open)}
            >
                <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-whatsapp'}`} aria-hidden="true" />
            </button>
        </aside>
    );
};

export default WhatsAppWidget;
