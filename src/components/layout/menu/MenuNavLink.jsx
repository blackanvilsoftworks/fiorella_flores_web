const MenuNavLink = ({ name, path, collapseMenu, icon = null, className = 'nav-link'}) => {
  return (
    <li className='nav-item'>
      <a className={className} href={path} onClick={collapseMenu}>{icon}{name}</a>
    </li>
  );
};
export default MenuNavLink;