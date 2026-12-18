import './MeasurementsGuidePage.scss';
import { useTranslation } from 'react-i18next';

const measurementKeys = ['bust', 'waist', 'breastRadius'] as const;

const MeasurementsGuidePage = () => {
    const { t } = useTranslation('legal');

    return (
        <main className="measurements-page">
            <div className="measurements-page__inner">
                <p className="editorial-eyebrow">{t('measurements.eyebrow')}</p>
                <h1>{t('measurements.title')}</h1>
                <p className="measurements-page__intro">{t('measurements.intro')}</p>
                <div className="measurements-page__grid">
                    {measurementKeys.map((key, index) => {
                        const measurement = t(`measurements.items.${key}`);

                        return (
                            <section className="measurement-placeholder" key={key}>
                                <span>0{index + 1}</span>
                                <h2>{measurement}</h2>
                                <div
                                    className="measurement-placeholder__image"
                                    role="img"
                                    aria-label={t('measurements.imagePlaceholder', { measurement })}
                                />
                                <p>{t('measurements.instructionsPlaceholder')}</p>
                            </section>
                        );
                    })}
                </div>
            </div>
        </main>
    );
};

export default MeasurementsGuidePage;
