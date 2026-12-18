import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../../constants/brand';
import GarmentCareModal from '../common/GarmentCareModal/GarmentCareModal';
import './HowToOrder.scss';

const paymentPlans = {
    standard: '50% al iniciar y 50% al entregar.',
    custom: '50% al iniciar, 30% en el primer fitting (o Meet de avance a distancia) y 20% al entregar.'
};

const modalities = [
    {
        number: '01',
        title: 'Talle estándar con ajuste de calce',
        timing: 'Aproximadamente 15 días',
        description: 'Elegís talle S, M o L y compartís tus medidas para ajustar el calce.',
        details: ['Contorno de Busto', 'Contorno de Cintura', 'Radio de Mama'],
        payment: paymentPlans.standard
    },
    {
        number: '02',
        title: 'A medida',
        timing: 'Aproximadamente 21 días',
        description: 'Incluye toma de medidas presencial y fitting de calce. A distancia, hacemos una Meet guiada para las medidas y otra Meet de avance.',
        details: [],
        payment: paymentPlans.custom
    },
    {
        number: '03',
        title: 'Diseño único a medida',
        timing: 'Aproximadamente 40 días',
        description: 'Comenzamos con una Meet gratuita para referencias y moodboard. Una segunda Meet permite aprobar el diseño antes de iniciar la prenda.',
        details: [`Pago inicial fijo de USD ${BRAND.pricing.customDesignFeeUsd} para iniciar el diseño; no reembolsable.`],
        payment: `Al aprobar la prenda se define su valor y se aplica el plan de A medida: ${paymentPlans.custom}`
    }
];

const HowToOrder = () => {
    const [isCareModalOpen, setIsCareModalOpen] = useState(false);

    return (
        <section className="how-to-order" id="como-encargar" aria-labelledby="how-to-order-title">
            <div className="how-to-order__inner">
                <header className="how-to-order__intro">
                    <p className="editorial-eyebrow">El proceso</p>
                    <h2 id="how-to-order-title">Cómo encargar</h2>
                    <p>Elegí la modalidad que mejor acompaña tu idea. Los plazos se cuentan desde la primera transferencia o pago.</p>
                </header>

                <div className="how-to-order__modalities">
                    {modalities.map((modality) => (
                        <article className="modality-card" key={modality.number}>
                            <span className="modality-card__number">{modality.number}</span>
                            <p className="modality-card__timing">{modality.timing}</p>
                            <h3>{modality.title}</h3>
                            <p className="modality-card__description">{modality.description}</p>
                            {modality.details.length > 0 && (
                                <ul className="modality-card__details">
                                    {modality.details.map((detail) => <li key={detail}>{detail}</li>)}
                                </ul>
                            )}
                            <div className="modality-card__payment">
                                <strong>Plan de pagos</strong>
                                <p>{modality.payment}</p>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="how-to-order__practical">
                    <article>
                        <p className="editorial-eyebrow">Pagos</p>
                        <h3>Montos claros, en cada etapa</h3>
                        <ul>
                            <li>Los precios se expresan en USD.</li>
                            <li>Si pagás en ARS, se toma el dólar oficial venta del día de cada pago; el monto en pesos no queda congelado.</li>
                            <li>Podés abonar en efectivo en GBA o por transferencia / Mercado Pago.</li>
                        </ul>
                    </article>
                    <article>
                        <p className="editorial-eyebrow">Envíos</p>
                        <h3>Coordinamos la entrega</h3>
                        <ul>
                            <li>El envío en GBA, incluido CABA, tiene un valor de USD {BRAND.pricing.gbaShippingUsd}.</li>
                            <li>Fuera de GBA, coordinamos la opción de envío por WhatsApp.</li>
                        </ul>
                    </article>
                </div>

                <footer className="how-to-order__footer">
                    <button className="text-button" type="button" onClick={() => setIsCareModalOpen(true)}>
                        Cuidados de las prendas
                        <i className="bi bi-arrow-up-right" aria-hidden="true" />
                    </button>
                    <Link className="text-button" to="/terminos">
                        Términos y Condiciones
                        <i className="bi bi-arrow-up-right" aria-hidden="true" />
                    </Link>
                </footer>
            </div>
            <GarmentCareModal isOpen={isCareModalOpen} onClose={() => setIsCareModalOpen(false)} />
        </section>
    );
};

export default HowToOrder;
