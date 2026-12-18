import { createBrowserRouter } from "react-router-dom";

import Layout           from '../components/layout/Layout.jsx';

import Home             from '../pages/home/Home.jsx';

import ProductDetails   from '../pages/home/product_details/ProductDetails.jsx';

import Error404         from '../pages/errors/Error404.jsx';

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        errorElement: <Error404 />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "detalle_producto/:product_name/:product_id",
                element: <ProductDetails />
            }
        ]
    }
]);

export default router;