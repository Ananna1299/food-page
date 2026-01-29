import React from 'react';
import Logo from '../Logo/Logo';

const Loading = () => {
    return (
        <div className='min-h-screen flex flex-col items-center justify-center gap-3'>
            <Logo></Logo>
            <div className="text-secondary font-bold text-5xl ">L <span className="loading loading-spinner text-warning"></span>ading
        </div>
        </div>
    );
};

export default Loading;