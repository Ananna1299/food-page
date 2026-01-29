import React from 'react';
import Navbar from '../Shared/Navbar/Navbar';
import Footer from '../Shared/Footer/Footer';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import { useOutletContext } from 'react-router';

const AddRecipe = () => {

    const { recipes, setRecipes }= useOutletContext();
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    }= useForm()

    const handleRecipe=(data)=>{
        const name=data.recipeName
        const image=data.photo
        const ingredients=data.ingredients.split(",")
        const instructions=data.instructions.split(",")
        const cookingTime=Number(data.cookingTime)
        console.log(name,image,ingredients,instructions,cookingTime)

        const newRecipe = {
                id: crypto.randomUUID(), 
                name: name,
                image:image,
                ingredients:ingredients,
                instructions:instructions,
                cookTimeMinutes:cookingTime
               };

         setRecipes([...recipes, newRecipe]);


        Swal.fire({
                icon: 'success',
                title: 'Created!',
                text: 'Recipe added successfully',
                timer: 2000,
                showConfirmButton: false,
            });
            reset();
    }


    return (
        <div>
            <Navbar></Navbar>
            <div className='min-h-screen w-11/12 mx-auto'>
            <div className='my-10'>
                <h2 className='text-bold text-5xl text-secondary text-center font-tan mb-10'>
    Add Recipe
  </h2>

  <form  className='w-full rounded-xl ' onSubmit={handleSubmit(handleRecipe)}>
                <fieldset  className="fieldset ">
                    {/*name */}
                <label className="label font-bold text-secondary">Recipe Name</label>
                <input type="text" className="input w-full" placeholder="Recipe Name" 
                {...register("recipeName" , { required: true, maxLength:40})} />

                {errors.recipeName?.type === "required" && (
                 <p className='text-red-600 font-semibold'>Please provide recipe Name</p>
      )}
                {errors.recipeName?.type === "maxLength" && (
                 <p className='text-red-600 font-semibold'>Maximum Length 40 characters</p>
      )}  


       <label className="label font-bold mt-4 text-secondary">Food Image</label>
                <input type="text" className="input w-full" placeholder="Image" 
                {...register("photo" )} />

                
              

                <label className="label font-bold mt-4 text-secondary">Ingredients (example: Tomato sauce, Pizza dough)</label>
                <input type="text" className="input w-full" placeholder="Provide the ingredients" 
                {...register("ingredients" , { required: true})} />


                {errors.ingredients?.type === "required" && (
                 <p className='text-red-600 font-semibold'>Please provide ingredients</p>
      )}



      <label className="label font-bold mt-4 text-secondary">Instructions (example: a, b)</label>
                <input type="text" className="input w-full" placeholder="Provide the instructions" 
                {...register("instructions" , { required: true})} />


                {errors.instructions?.type === "required" && (
                 <p className='text-red-600 font-semibold'>Please provide instructions</p>
      )}



      <label className="label font-bold mt-4 text-secondary">Cooking Time</label>
                <input type="number" className="input w-full" placeholder="Cooking Time per Minutes" 
                {...register("cookingTime" , { required: true})} />

               
                {errors.cookingTime?.type === "required" && (
                 <p className='text-red-600 font-semibold'>Cooking time is required</p>
      )}

                

            <button  className="mt-4 w-60 cursor-pointer bg-secondary shadow-[0px_4px_32px_0_rgba(255,193,7,0.6)] px-6 py-3 rounded-xl border border-slate-500 text-white font-medium group hover:cursor-pointer">Craft a Delicious Recipe</button>

                </fieldset>
            </form>

            </div>

            </div>
            <Footer></Footer>
            
        </div>
    );
};

export default AddRecipe;