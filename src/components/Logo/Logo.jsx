import React from 'react';
import './Logo.css';
import Img_logo from '../../assets/logo.png';

function Logo() {
    return (
      <div className='logo-header'>
        <img src={Img_logo} alt="Logo Century 21" className="logo-img" />
      </div>
    );
  }

export default Logo;