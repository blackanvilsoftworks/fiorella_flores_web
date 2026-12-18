import { Link } from 'react-router-dom';
import './Error404.scss';

const Error404 = () => (
    <main className="not-found-page">
        <div className="not-found-page__card">
            <p className="editorial-eyebrow">Fiorella Designs</p>
            <span className="not-found-page__code">404</span>
            <h1>Esta página no está disponible</h1>
            <p>Puede que el enlace haya cambiado o que la página ya no exista.</p>
            <Link to="/" className="not-found-page__home-link">Volver al inicio</Link>
        </div>
    </main>
);

export default Error404;
