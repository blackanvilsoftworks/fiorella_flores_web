import { BRAND } from '../../constants/brand';
import './TermsPage.scss';

const TermsPage = () => (
    <main className="legal-page">
        <div className="legal-page__inner">
            <p className="editorial-eyebrow">Información del encargo</p>
            <h1>Términos y Condiciones</h1>
            <section>
                <h2>Plazos de confección</h2>
                <p>Los plazos aproximados son 15 días para talle estándar con ajuste de calce, 21 días para confección a medida y 40 días para diseño único a medida. Se cuentan desde la primera transferencia o pago.</p>
            </section>
            <section>
                <h2>Seña y vigencia</h2>
                <p>La vigencia de cada seña se confirmará por separado para el encargo correspondiente. Esta página no establece un plazo general.</p>
            </section>
            <section>
                <h2>Pagos y tipo de cambio</h2>
                <p>Los precios se expresan en USD. Los pagos en ARS se calculan al dólar oficial venta del día en que se realiza cada cuota; el monto en pesos no queda congelado entre pagos.</p>
                <p>Para diseño único a medida se abonan USD {BRAND.pricing.customDesignFeeUsd} al iniciar el diseño. Al aprobar la prenda se define el valor y se aplica el plan de pagos informado para la modalidad a medida.</p>
            </section>
            <section>
                <h2>Pruebas y alcance del fitting</h2>
                <p>La modalidad a medida incluye toma presencial de medidas y un fitting de calce. A distancia, incluye una Meet guiada para tomar medidas y una Meet de avance en lugar del primer fitting. La modalidad de talle estándar contempla un ajuste de calce a partir de las medidas solicitadas.</p>
            </section>
            <section>
                <h2>Confección a pedido y cancelaciones</h2>
                <p>Al tratarse de prendas confeccionadas a pedido o a medida, una vez iniciado el trabajo no se realizan devoluciones de dinero. El pago inicial de USD {BRAND.pricing.customDesignFeeUsd} destinado al diseño tampoco es reembolsable.</p>
            </section>
        </div>
    </main>
);

export default TermsPage;
