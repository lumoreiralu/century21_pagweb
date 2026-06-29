import React, { useState } from "react"; 
import './MenuBody.css';
import { Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from 'reactstrap';

function MenuBody({ title, options }){
    const[dropdown, setDropdown] = useState(false);
    const openCloseDropdown=()=>{
        setDropdown(!dropdown);
    }
    return(
        <Dropdown  isOpen={dropdown} toggle={openCloseDropdown}> 
            <DropdownToggle className="drop-body" caret>
                {title}
            </DropdownToggle>

            <DropdownMenu>
                {options.map((option, index) => (
                        <DropdownItem key={index}>
                            {option}
                        </DropdownItem>
                    ))}
            </DropdownMenu>
        </Dropdown>
    );
}

export default MenuBody;