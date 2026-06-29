import React from "react";
import './Body.css';
import MenuBody from '../MenuBody/MenuBody';
import InputBody from "../InputBody/InputBody";
import { InputGroup } from "reactstrap";

function Body(){
    const operatingOptions = ["Venta", "Alquiler"];
    const propertyOptions = ["Casas", "Departamentos", "Terrenos", "Locales", "Otros", "Casas", "Departamentos"];
    return(
        <div className="container mt-5">

            <InputGroup className="shadow-sm"> 

                <MenuBody title="Venta" options={operatingOptions} />

                <MenuBody title="Casas" options={propertyOptions} />

                <InputBody />

                <button className="btn" style={{ backgroundColor: '#c2b280', color: 'black' }} type="button">
                <i className="bi bi-search"></i> 🔍
                </button>

            </InputGroup>

            </div>
    );
}
export default Body;