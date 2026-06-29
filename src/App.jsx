import React, {useState} from 'react';
import MiFondo from './assets/index.jpg';
import Header from './components/Header/Header';
import './App.css';
import Body from './components/Body/Body';
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  return (
    <div className="fondo-pagina" style={{ '--bg-image': `url(${MiFondo})` }}>
      <Header />
      <div className='input-group'>
        <Body />
      </div>
      
    </div>
  );
}

export default App;