import { createBrowserRouter } from "react-router-dom";

import Layout           from '../components/layout/Layout.jsx';

import Home             from '../pages/home/Home.jsx';

// import ProductDetails   from '../pages/home/product_details/ProductDetails.jsx';

import Error404         from '../pages/errors/Error404.jsx';

// import Cart             from "../pages/home/cart/CartPage.jsx";

// import MyOrdersPage     from "../pages/home/orders/MyOrders.jsx";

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
            // {
            //     path: "detalle_producto/:id_product",
            //     element: <ProductDetails />
            // },
            // {
            //     path: "carrito",
            //     element: <Cart />
            // },
            // {
            //     path: "mis_pedidos",
            //     element: <MyOrdersPage />
            // }
        ]
    }
]);

export default router;