import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { BRAND } from '../../constants/brand';
import GarmentCareModal from '../common/GarmentCareModal/GarmentCareModal';
import './HowToOrder.scss';

const modalityKeys = ['standard', 'madeToMeasure', 'customDesign'] as const;

const HowToOrder = () => {
    const [isCareModalOpen, setIsCareModalOpen] = useState(false);
    const { t } = useTranslation('home');

    return (
        <section className="how-to-order" id="como-encargar" aria-labelledby="how-to-order-title">
            <div className="how-to-order__inner">
                <header className="how-to-order__intro">
                    <p className="editorial-eyebrow">{t('order.eyebrow')}</p>
                    <h2 id="how-to-order-title">{t('order.title')}</h2>
                    <p>{t('order.intro')}</p>
                </header>

                <div className="how-to-order__modalities">
                    {modalityKeys.map((key, index) => {
                        const prefix = `order.modalities.${key}`;
                        const details = key === 'madeToMeasure'
                            ? ''
                            : t(`${prefix}.details`, { designFeeUsd: BRAND.pricing.customDesignFeeUsd });

                        return (
                            <article className="modality-card" key={key}>
                                <span className="modality-card__number">0{index + 1}</span>
                                <p className="modality-card__timing">{t(`${prefix}.timing`)}</p>
                                <h3>{t(`${prefix}.title`)}</h3>
                                <p className="modality-card__description">{t(`${prefix}.description`)}</p>
                                {details && (
                                    <ul className="modality-card__details">
                                        {details.split(' · ').map((detail) => <li key={detail}>{detail}</li>)}
                                    </ul>
                                )}
                                <div className="modality-card__payment">
                                    <strong>{t('order.paymentPlan')}</strong>
                                    <p>{t(`${prefix}.payment`)}</p>
                                </div>
                            </article>
                        );
                    })}
                </div>

                <div className="how-to-order__practical">
                    <article>
                        <p className="editorial-eyebrow">{t('order.payments.eyebrow')}</p>
                        <h3>{t('order.payments.title')}</h3>
                        <ul>
                            <li>{t('order.payments.usd')}</li>
                            <li>{t('order.payments.exchangeRate')}</li>
                            <li>{t('order.payments.methods')}</li>
                        </ul>
                    </article>
                    <article>
                        <p className="editorial-eyebrow">{t('order.shipping.eyebrow')}</p>
                        <h3>{t('order.shipping.title')}</h3>
                        <ul>
                            <li>{t('order.shipping.local', { shippingUsd: BRAND.pricing.gbaShippingUsd })}</li>
                            <li>{t('order.shipping.other')}</li>
                        </ul>
                    </article>
                </div>

                <footer className="how-to-order__footer">
                    <button className="text-button" type="button" onClick={() => setIsCareModalOpen(true)}>
                        {t('order.care')}
                        <i className="bi bi-arrow-up-right" aria-hidden="true" />
                    </button>
                    <Link className="text-button" to="/terminos">
                        {t('order.terms')}
                        <i className="bi bi-arrow-up-right" aria-hidden="true" />
                    </Link>
                </footer>
            </div>
            <GarmentCareModal isOpen={isCareModalOpen} onClose={() => setIsCareModalOpen(false)} />
        </section>
    );
};

export default HowToOrder;
