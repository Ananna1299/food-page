import React from 'react';
import Logo from '../../../Components/Logo/Logo';
import { Link } from 'react-router';

const Navbar = () => {
    return (
        <div className='w-11/12 mx-auto'>
            <div className='flex justify-between items-center py-5'>
               <Logo></Logo>


               
               <Link to={"/add-food"}
  className="cursor-pointer bg-secondary shadow-[0px_4px_32px_0_rgba(255,193,7,0.6)] px-6 py-3 rounded-xl border border-slate-500 text-white font-medium group"
>
  <div className="relative overflow-hidden">
    <p
      className="group-hover:-translate-y-7 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)] font-semibold"
    >
      Add Recipe
    </p>
    <p
      className="absolute top-7 left-0 group-hover:top-0 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)] font-semibold"
    >
       Add Recipe
    </p>
  </div>
</Link>

            </div>
            
        </div>
    );
};

export default Navbar;