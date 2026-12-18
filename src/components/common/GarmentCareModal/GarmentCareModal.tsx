import { useEffect } from 'react';
import './GarmentCareModal.scss';

interface GarmentCareModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const GarmentCareModal = ({ isOpen, onClose }: GarmentCareModalProps) => {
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
                    aria-label="Cerrar cuidados de prendas"
                >
                    <i className="bi bi-x-lg" aria-hidden="true" />
                </button>
                <p className="editorial-eyebrow">Cuidados</p>
                <h2 id="garment-care-title">Cómo cuidar tu corset</h2>
                <ul>
                    <li>Lavar a mano con agua fría y jabón neutro.</li>
                    <li>No retorcer la prenda para quitar el exceso de agua.</li>
                    <li>Secar en posición horizontal y a la sombra.</li>
                    <li>Guardar plano o colgado, sin deformar las ballenas.</li>
                </ul>
            </section>
        </div>
    );
};

export default GarmentCareModal;
