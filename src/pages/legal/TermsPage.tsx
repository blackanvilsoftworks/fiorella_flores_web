import { BRAND } from '../../constants/brand';
import { useTranslation } from 'react-i18next';
import './TermsPage.scss';

const TermsPage = () => {
    const { t } = useTranslation('legal');

    return (
        <main className="legal-page">
            <div className="legal-page__inner">
                <p className="editorial-eyebrow">{t('terms.eyebrow')}</p>
                <h1>{t('terms.title')}</h1>
                <section>
                    <h2>{t('terms.sections.timing.title')}</h2>
                    <p>{t('terms.sections.timing.body')}</p>
                </section>
                <section>
                    <h2>{t('terms.sections.deposit.title')}</h2>
                    <p>{t('terms.sections.deposit.body')}</p>
                </section>
                <section>
                    <h2>{t('terms.sections.payments.title')}</h2>
                    <p>{t('terms.sections.payments.exchangeRate')}</p>
                    <p>{t('terms.sections.payments.designFee', { designFeeUsd: BRAND.pricing.customDesignFeeUsd })}</p>
                </section>
                <section>
                    <h2>{t('terms.sections.fitting.title')}</h2>
                    <p>{t('terms.sections.fitting.body')}</p>
                </section>
                <section>
                    <h2>{t('terms.sections.cancellations.title')}</h2>
                    <p>{t('terms.sections.cancellations.body', { designFeeUsd: BRAND.pricing.customDesignFeeUsd })}</p>
                </section>
            </div>
        </main>
    );
};

export default TermsPage;
