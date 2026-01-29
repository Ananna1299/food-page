import React from 'react';
import Logo from '../../../Components/Logo/Logo';
import { Link } from 'react-router';
import { FaFacebook } from 'react-icons/fa';
import { RiInstagramFill, RiTwitterXFill } from 'react-icons/ri';

const Footer = () => {
    return (
        <footer className="footer footer-horizontal footer-center bg-black  p-10">
  <aside>
    <Logo></Logo>
    <div className="">
      <span className='font-bold text-secondary'>Where Every Recipe Tells a Story</span>
      
      <p className='mt-2 '>Providing reliable tech since 2020</p>
    </div>
    <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
  </aside>
  <nav>
    <div className="grid grid-flow-col gap-4">
     <a
              href="https://facebook.com"
              target="_blank"
              className="text-secondary hover:text-white"
            >
              <FaFacebook size={30} />
            </a>
      <a
              href="https://www.instagram.com/"
              target="_blank"
              className="text-secondary hover:text-white"
            >
             <RiInstagramFill size={30} />
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              className="text-secondary hover:text-white"
            >
              <RiTwitterXFill size={30} />
            </a>
    </div>
  </nav>
</footer>
    );
};

export default Footer;