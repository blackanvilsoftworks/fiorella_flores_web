import { createBrowserRouter } from 'react-router-dom';

import Layout from '../components/layout/Layout';
import Home from '../pages/home/Home';
import ProductDetails from '../pages/home/product_details/ProductDetails';
import Error404 from '../pages/errors/Error404';
import MeasurementsGuidePage from '../pages/legal/MeasurementsGuidePage';
import PrivacyPolicyPage from '../pages/legal/PrivacyPolicyPage';
import TermsPage from '../pages/legal/TermsPage';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        errorElement: <Error404 />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: 'producto/:slug',
                element: <ProductDetails />
            },
            {
                path: 'terminos',
                element: <TermsPage />
            },
            {
                path: 'privacidad',
                element: <PrivacyPolicyPage />
            },
            {
                path: 'guia_de_medidas',
                element: <MeasurementsGuidePage />
            }
        ]
    },
    {
        path: '*',
        element: <Error404 />
    }
]);

export default router;