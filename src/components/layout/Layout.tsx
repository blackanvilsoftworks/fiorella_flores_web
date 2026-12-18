import { Outlet } from 'react-router-dom';
import Menu from './menu/Menu';
import Footer from './footer/Footer.jsx';
import WhatsAppWidget from '../common/WhatsAppWidget/WhatsAppWidget';

import './Layout.scss';

const Layout = () => {
    return (
        <div className="layout">
            <Menu />
            <div className="layout__main">
                <Outlet />
            </div>
            <Footer />
            <WhatsAppWidget />
        </div>
    );
};

export default Layout;