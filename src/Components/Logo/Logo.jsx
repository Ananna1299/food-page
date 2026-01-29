import React from 'react';
import logo from "../../assets/logo.png"
import { Link } from 'react-router';

const Logo = () => {
    return (
        <Link to={"/"}>
             <img className='h-20 w-full' src={logo} alt="" />
            
        </Link>
    );
};

export default Logo;