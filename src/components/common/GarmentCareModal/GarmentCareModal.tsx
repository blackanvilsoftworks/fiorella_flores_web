import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './GarmentCareModal.scss';

interface GarmentCareModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const GarmentCareModal = ({ isOpen, onClose }: GarmentCareModalProps) => {
    const { t } = useTranslation();

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="garment-care-backdrop"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <section
                className="garment-care-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="garment-care-title"
            >
                <button
                    className="garment-care-modal__close"
                    type="button"
                    onClick={onClose}
                    aria-label={t('care.close')}
                >
                    <i className="bi bi-x-lg" aria-hidden="true" />
                </button>
                <p className="editorial-eyebrow">{t('care.eyebrow')}</p>
                <h2 id="garment-care-title">{t('care.title')}</h2>
                <p>{t('care.intro')}</p>
                <ul>
                    <li>{t('care.steps.0')}</li>
                    <li>{t('care.steps.1')}</li>
                    <li>{t('care.steps.2')}</li>
                    <li>{t('care.steps.3')}</li>
                </ul>
            </section>
        </div>
    );
};

export default GarmentCareModal;
