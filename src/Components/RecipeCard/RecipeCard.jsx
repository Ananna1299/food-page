import React from 'react';
import { CiClock2 } from 'react-icons/ci';
import { GiForkKnifeSpoon } from 'react-icons/gi';
import { Link } from 'react-router';

const RecipeCard = ({recipe}) => {
    const {
    id,
    name,
    image,
    ingredients,
    cookTimeMinutes
  } = recipe;
    return (
        <div className=" border border-secondary p-2 rounded-xl hover:scale-105 shadow-md overflow-hidden hover:shadow-xl transition duration-300 flex flex-col">
      
     
      <div className="h-64 w-full overflow-hidden">
        <img
          src={image}
          alt={name}
          className=" rounded-xl w-full h-full object-cover hover:scale-105 transition duration-500"
        />
      </div>

     
      <div className="p-4 flex flex-col grow">
        
      <div className='flex gap-2'>
        <GiForkKnifeSpoon size={20} color='yellow' />
         <h2 className="text-lg font-semibold mb-2 text-secondary">{name}</h2>
      </div>
       

       
        <ul className="text-sm  mb-3 list-disc list-inside">
          {ingredients.slice(0, 3).map((item, index) => (
            <li className='text-primary mb-1.5' key={index}>{item}</li>
          ))}
        </ul>

     
        <p className="text-sm  mb-4 flex space-x-2">
          <CiClock2 size={20} color='yellow' /> <span className='text-secondary font-semibold'>Cooking Time:</span> <span className="font-medium text-primary">{cookTimeMinutes} mins</span>
        </p>


     

        <Link
          to={`/recipe-details/${id}`}
          className=" mt-auto bg-secondary text-white font-semibold text-center  py-2 rounded-lg hover:bg-orange-300 transition"
        >
          View Details
        </Link>
      
     
        
      </div>
    </div>
    );
};

export default RecipeCard;