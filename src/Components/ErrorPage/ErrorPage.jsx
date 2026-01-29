import React from 'react';
import error from "../../assets/errorLogo.png"
import { useNavigate } from 'react-router';

const ErrorPage = () => {
    const navigate=useNavigate()
    return (
        <div className='flex justify-center items-center min-h-screen flex-col'>
            <img className='' src={error} alt="error logo" />
            <button onClick={()=>navigate(-1)} className='btn btn-secondary'>Go Back</button>
            
            
        </div>
    );
};

export default ErrorPage;