import { useTranslation } from 'react-i18next';
import { BRAND } from '../../../constants/brand';
import './Angel.scss';

const galleryIndexes = [5, 6, 7, 8, 9, 10] as const;

const Angel = () => {
    const { t } = useTranslation('products');
    const productName = t('catalog.angel.name');
    const baseImagesPath = `${BRAND.r2PublicUrl}/corset_angel`;
    const images = Array.from({ length: 11 }, (_, index) => `${baseImagesPath}/angel_${index + 1}.jpg`);

    return (
        <div className="angel-detail">
            <section className="angel-detail__opening" aria-label={t('angel.sections.opening')}>
                <img
                    className="angel-detail__opening-image"
                    src={images[0]}
                    alt={t('angel.imageAlt.view', { name: productName, number: 1 })}
                />
            </section>

            <section className="angel-detail__intro">
                <img
                    className="angel-detail__intro-image"
                    src={images[1]}
                    alt={t('angel.imageAlt.view', { name: productName, number: 2 })}
                />
                <div className="angel-detail__intro-copy">
                    <h2>{t('angel.title', { name: productName })}</h2>
                    <p>{BRAND.designerName}</p>
                </div>
            </section>

            <section className="angel-detail__feature" aria-label={t('angel.sections.construction')}>
                <img
                    className="angel-detail__feature-image"
                    src={images[2]}
                    alt={t('angel.imageAlt.view', { name: productName, number: 3 })}
                />
                <div className="angel-detail__feature-copy">
                    <h2>{t('angel.title', { name: productName })}</h2>
                    <p>{t('angel.description.construction')}</p>
                </div>
            </section>

            <section className="angel-detail__inspiration" aria-label={t('angel.sections.inspiration')}>
                <img
                    src={images[3]}
                    alt={t('angel.imageAlt.view', { name: productName, number: 4 })}
                />
                <img
                    src={images[4]}
                    alt={t('angel.imageAlt.view', { name: productName, number: 5 })}
                />
                <div className="angel-detail__inspiration-copy">
                    <h2>{t('angel.title', { name: productName })}</h2>
                    <p>{t('angel.description.inspiration')}</p>
                </div>
            </section>

            <section className="angel-detail__gallery" aria-label={t('angel.sections.gallery')}>
                {galleryIndexes.map((imageIndex) => (
                    <img
                        key={imageIndex}
                        src={images[imageIndex]}
                        alt={t('angel.imageAlt.detail', { name: productName, number: imageIndex + 1 })}
                    />
                ))}
            </section>

            <section className="angel-detail__closing" aria-label={t('angel.sections.closing')}>
                <img
                    className="angel-detail__closing-image"
                    src={images[8]}
                    alt={t('angel.imageAlt.final', { name: productName })}
                />
                <h2>{BRAND.designerName}</h2>
            </section>
        </div>
    );
};

export default Angel;
