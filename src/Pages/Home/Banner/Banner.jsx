import React from 'react';
import banner from "../../../assets/banner4.jpg"
import Navbar from '../../Shared/Navbar/Navbar';

const Banner = () => {
    return (
        <div
         className="h-96 lg:h-[700px] bg-cover bg-center bg-no-repeat mb-20 "
          style={{ backgroundImage: `url(${banner})` }}>
            <Navbar></Navbar>
            

            
        </div>
    );
};

export default Banner;