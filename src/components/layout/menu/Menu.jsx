import useMainData  from '../../../hooks/useMainData.js';
// import useCart      from '../../../hooks/useCart.js';
import { Link }     from 'react-router-dom';

import './Menu.scss';
import { useRef }   from 'react';
import MenuNavLink  from '../menu/MenuNavLink.jsx';

const LINKS = [
    { name: 'Inicio'    , path: '/#inicio'      },
    { name: 'Productos' , path: '/#productos'   },
    { name: 'Pagos'     , path: '/#pagos'       },
    { name: 'Envíos'    , path: '/#envios'      },
    { name: 'Contacto'  , path: '/#contacto'    }
];

const Menu = () => {
    // const { cartItems }     = useCart();
    const { globalInfo }    = useMainData();

    const menuBtn   = useRef(null);
    const menuList  = useRef(null);

    const collapseMenu = () => {
        if (!menuBtn.current.classList.contains('collapsed')) {
            menuBtn.current.classList.add('collapsed');
            menuBtn.current.setAttribute('aria-expanded', 'false');
            menuList.current.classList.remove('show');
        }
    };

    return (
        <nav id="navbar_container" className="navbar navbar-expand-md navbar-light m-0 p-0 fixed-top shadow">
            <div className="container-fluid">
                <a className="navbar-brand" href="/#inicio">
                    <img className="d-inline-block align-text-top me-2" src="/navbar-logo.png" alt={`${globalInfo.name} Logo`} height="40" />
                    <span className="ms-2 navbar-title">{globalInfo.name.toUpperCase()}</span>
                </a>
                <button ref={menuBtn} className="navbar-toggler border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation" type="button">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div ref={menuList} id="navbarNav" className="collapse navbar-collapse text-center ps-auto">
                    <ul className="navbar-nav ms-auto">
                        { 
                            LINKS.map(({ name, path }) => (
                                <MenuNavLink 
                                    key={name} 
                                    name={name} 
                                    path={path} 
                                    collapseMenu={collapseMenu} 
                                />
                            )) 
                        }
                        {/* <MenuNavLink 
                            name='Mis Pedidos' 
                            path='/mis_pedidos' 
                            collapseMenu={collapseMenu}
                        />
                        <MenuNavLink 
                            name={<span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"></span>}
                            path='/carrito' 
                            collapseMenu={collapseMenu} 
                            icon={<i className="bi bi-cart3 fs-5"></i>} 
                            className='nav-link position-relative'
                        />
                        <MenuNavLink 
                            name={<span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{cartItems.length}</span>}
                            path='/carrito' 
                            collapseMenu={collapseMenu} 
                            icon={<i className="bi bi-cart3 fs-5"></i>} 
                            className='nav-link position-relative'
                        /> */}
                    </ul>
                </div>
            </div>
        </nav>
    );
};
export default Menu;