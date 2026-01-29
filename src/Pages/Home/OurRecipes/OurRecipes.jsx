import React from 'react';
import RecipeCard from '../../../Components/RecipeCard/RecipeCard';

const OurRecipes = ({recipes}) => {
    //console.log(recipes)
    return (
        <div className='w-11/12 mx-auto mb-20'>
            <p className='text-bold text-5xl text-secondary text-center font-tan mb-10'>
                Taste the Best Recipes
            </p>
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
                {
                     recipes.map((recipe,index)=>(
                     <RecipeCard recipe={recipe} key={index}></RecipeCard>))
                }
            </div>
            
        </div>
    );
};

export default OurRecipes;