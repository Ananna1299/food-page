import React from 'react';
import cookiesLeft from "../../../assets/cookies1.jpg"
import cookiesR1 from "../../../assets/cookies2.png"
import cookiesR2 from "../../../assets/cookies3.png"

const AboutUs = () => {
    return (
        <div className='w-11/12 mx-auto mb-20'>
            <p className='text-bold text-5xl text-secondary text-center font-tan mb-10'>
                About Us
            </p>
            <div className='hidden lg:block'>
                <div className='flex flex-row justify-between gap-6 '>
                <div className=" h-[500px]  rounded-xl shadow-lg flex-1">
          <img
            src={cookiesLeft}
            alt="cookiepic"
            className="w-full h-full rounded-xl  hover:scale-105 transition duration-500"
          />
        </div>


                <div className='flex-2 flex flex-col justify-between'>
                    <div>
                        <p className='text-justify'><span className='text-secondary font-semibold text-xl'>Welcome</span> to our food recipe website, where passion for cooking meets the joy of sharing delicious meals. We believe anyone can create amazing dishes with the right guidance, simple ingredients, and a little creativity. Our collection includes quick snacks, healthy options, comforting family meals, and delightful desserts for every occasion. Each recipe is carefully crafted with step-by-step instructions to make cooking easy and enjoyable for everyone, from beginners to experienced home chefs. Our mission is to inspire confidence in the kitchen and bring people together through food, flavor, and memorable homemade experiences shared around the table. </p>
                    </div>
                    <div className='flex justify-evenly gap-3'>
                         <div className='flex-1'>
                            <img
            src={cookiesR1}
            alt="cookiepic"
            className="rounded-xl w-full h-[200px] lg:h-[250px] hover:scale-105 transition duration-500"
          />
                         </div>

        <div className='flex-1'>
            <img
            src={cookiesR2}
            alt="cookiepic"
            className="w-full h-[200px] lg:h-[250px] rounded-xl  hover:scale-105 transition duration-500"
          />
        </div>


                    </div>

                </div>
            </div>
            </div>


            <div className='lg:hidden'>
                <div className='flex flex-row justify-between items-center gap-6 '>
                    <div className="   rounded-xl shadow-lg flex-1">
          <img
            src={cookiesLeft}
            alt="cookiepic"
            className="w-full h-full rounded-xl  hover:scale-105 transition duration-500"
          />
        </div>
        <div className='flex  flex-col justify-between gap-3 flex-1 '>
                         <div className='flex-1'>
                            <img
            src={cookiesR1}
            alt="cookiepic"
            className="rounded-xl w-full  hover:scale-105 transition duration-500"
          />
                         </div>

        <div className='flex-1'>
            <img
            src={cookiesR2}
            alt="cookiepic"
            className="w-full   rounded-xl  hover:scale-105 transition duration-500"
          />
        </div>


                    </div>
        <div>

        </div>

                </div>
                <div className='mt-6'>
                        <p className='text-justify'>Welcome to our food recipe website, where passion for cooking meets the joy of sharing delicious meals. We believe anyone can create amazing dishes with the right guidance, simple ingredients, and a little creativity. Our collection includes quick snacks, healthy options, comforting family meals, and delightful desserts for every occasion. Each recipe is carefully crafted with step-by-step instructions to make cooking easy and enjoyable for everyone, from beginners to experienced home chefs. Our mission is to inspire confidence in the kitchen and bring people together through food, flavor, and memorable homemade experiences shared around the table. </p>
                    </div>


            </div>
            
        </div>

    );
};

export default AboutUs;