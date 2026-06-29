import React from 'react';
import './Header.css';
import Logo from '../Logo/Logo';

function Header() {
  return (
    
    <header className="header">
        
      <nav className="nav-container">
      
        <ul className="nav-list">
            <li><Logo /> </li>
          <li><a href="#encuentra">Encuentra una Propiedad</a></li>
          <li><a href="#confianos">Confíanos tu Propiedad</a></li>
          <li><a href="#unete">Únete a C21</a></li>
          <li><a href="#contacto">Contáctanos</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;