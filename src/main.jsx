import { StrictMode }       from 'react';
import { createRoot }       from 'react-dom/client';
import { RouterProvider }   from 'react-router-dom';
import { MainDataProvider } from './contexts/MainDataContext.jsx';

import './i18n/index.ts';
import router from './router/Router.tsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-ext-400.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-ext-600.css';
import '@fontsource/cormorant-garamond/latin-700.css';
import '@fontsource/cormorant-garamond/latin-ext-700.css';
import '@fontsource/manrope/latin-300.css';
import '@fontsource/manrope/latin-ext-300.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-ext-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-ext-500.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-ext-600.css';
import './index.scss';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <MainDataProvider>
            <RouterProvider router={router} />
        </MainDataProvider>
    </StrictMode>
);