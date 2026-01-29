import React, { useEffect, useRef, useState } from 'react';
import Navbar from '../Pages/Shared/Navbar/Navbar';
import Footer from '../Pages/Shared/Footer/Footer';
import { useNavigate, useOutletContext, useParams } from 'react-router';
import Loading from '../Components/Loading/Loading';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';


const RecipeDetails = () => {
      const {id}=useParams()
      const navigate=useNavigate()
      //console.log(id)
      const modalRef = useRef(null);
      const { recipes, setRecipes }= useOutletContext();

      const {register,handleSubmit,formState: { errors },setValue}= useForm()

     const [singleRecipes,setSingleRecipes]=useState([])
        const [loading,setLoading]=useState(true)
        
            useEffect(() => {
        fetch(`https://dummyjson.com/recipes/${id}`)
          .then(res => res.json())
          .then(data => {
           //console.log(data)
           setSingleRecipes(data)
            setLoading(false);
          });
      }, [id]);


    if ( loading){
        return <Loading></Loading>
    }
    console.log(recipes)

    const openEditModal = (singleRecipes) => {
           setValue('recipeName', singleRecipes.name);
           setValue('photo', singleRecipes.image);
           setValue('ingredients', singleRecipes.ingredients?.join(", "));
           setValue('instructions', singleRecipes.instructions?.join(", "));
           setValue('cookingTime',singleRecipes.cookTimeMinutes );

        modalRef.current.showModal()



    }


    const closeModal = () => {
        modalRef.current.close();
       
    };




     const handleRecipe=(data)=>{
        //console.log(data)
        //console.log(data.instructions)
        const updatedRecipe={
            ...singleRecipes,
            name:data.recipeName,
            ingredients:data.ingredients.split(","),
            instructions:data.instructions.split(","),
            cookTimeMinutes:Number(data.cookingTime)

        }
        //console.log(updatedRecipe)
       // console.log(updatedRecipe.instructions)
        setSingleRecipes(updatedRecipe);
         Swal.fire({
                         icon: 'success',
                         title: 'Updated!',
                         text: 'Recipe updated successfully',
                         timer: 2000,
                         showConfirmButton: false,
                     });
        closeModal()
        
     }


     //delete
     const handleDelete=(id)=>{
        console.log(id)
        const filterRecipes=recipes.filter(r=>r.id!==id)
        //console.log(filterRecipes)
        setRecipes(filterRecipes)
        Swal.fire({
                         icon: 'success',
                         title: 'Deleted!',
                         text: 'Recipe deleted successfully',
                         timer: 2000,
                         showConfirmButton: false,
                     });
     }

    return (
        <div>
            <Navbar></Navbar>
            <div className='min-h-screen w-11/12 mx-auto'>
            <div className='my-10'>
                <h2 className='text-bold text-5xl text-secondary text-center font-tan mb-10'>
    Food Recipe Details
  </h2>
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
    {/* LEFT: Image Section */}
    <div>
      <div className="rounded-2xl overflow-hidden border border-secondary">
        <img
          src={singleRecipes.image}
          alt={singleRecipes.name}
          className="w-full h-[520px] object-cover"
        />
      </div>

      
    </div>
    <div className="space-y-6">
         <h1 className="text-3xl lg:text-4xl font-extrabold text-secondary font-tan">
        {singleRecipes.name}
      </h1>
      <div className='grid grid-cols-2 gap-4'>
        <p><span className='text-secondary font-semibold'>Preparation Time: </span>{singleRecipes.prepTimeMinutes} <span> mins</span></p>
        <p><span className='text-secondary font-semibold'>Cooking Time: </span>{singleRecipes.cookTimeMinutes} <span> mins</span></p>
        <p><span className='text-secondary font-semibold'>Cuisine Time: </span>{singleRecipes.cuisine} </p>
        <p><span className='text-secondary font-semibold'>Calories per Service: </span>{singleRecipes.caloriesPerServing} <span> calories</span></p>
        <p><span className='text-secondary font-semibold'>Ratings: </span>{singleRecipes.rating} </p>
        <p><span className='text-secondary font-semibold'>Meal Type: </span>
        {singleRecipes.mealType.join(", ")} </p>
        <p><span className='text-secondary font-semibold'>Difficulty: </span>{singleRecipes.difficulty} </p>
        <p><span className='text-secondary font-semibold'>Total Reviews: </span>{singleRecipes.reviewCount} </p>
      </div>
      <div className='grid grid-cols-2 gap-4'>
        <div>
            <p className='text-secondary font-semibold mb-2'>Ingredient List</p>
        <ul className="text-sm  mb-3 list-disc list-inside">
          {singleRecipes.ingredients.map((item, index) => (
            <li className='text-primary mb-1.5' key={index}>{item}</li>
          ))}
        </ul>
        </div>
        <div className='space-y-2 space-x-2'>
            <button  onClick={() => navigate(-1)} className=" cursor-pointer bg-secondary shadow-[0px_4px_32px_0_rgba(255,193,7,0.6)] px-6 py-3 rounded-xl border border-slate-500 text-white font-medium group hover:cursor-pointer">Go Back</button>



            <button onClick={() => openEditModal(singleRecipes)} className='cursor-pointer rounded-xl font-medium bg-amber-100 px-6 py-3 text-secondary shadow-[0px_4px_32px_0_rgba(255,193,7,0.6)]'>Update Info</button>

            <button onClick={()=>handleDelete(singleRecipes.id)} className='cursor-pointer rounded-xl font-medium bg-red-400 px-6 py-3 text-white shadow-[0px_4px_32px_0_rgba(255,193,7,0.6)]'>Delete</button>
        </div>
      </div>
      

    </div>

  </div>
  <div className='mt-4'>
    <p className='text-secondary text-3xl bold mb-2'>Instructions</p>
    <ul className="text-sm  mb-3 list-disc list-inside">
          {singleRecipes.instructions.map((item, index) => (
            <li className='text-primary text-xl mb-1.5' key={index}>{item}</li>
          ))}
        </ul>


  </div>

            </div>


            </div>
            <Footer></Footer>











            <dialog ref={modalRef} className="modal  
        ">
            <div className="modal-box w-8/12 max-w-2xl bg-black">
                 <h2 className='text-bold text-5xl text-secondary text-center font-tan mb-3'>
    Update Recipe Information
  </h2>

  <form  className="space-y-4 " onSubmit={handleSubmit(handleRecipe)} >
                <fieldset  className="fieldset ">
                    {/*name */}
                <label className="label font-bold text-secondary">Recipe Name</label>
                <input type="text" className="input w-full" placeholder="Recipe Name" 
                {...register("recipeName" , { required: true})} />

                {errors.recipeName?.type === "required" && (
                 <p className='text-red-600 font-semibold'>Please provide recipe Name</p>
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

                

            <div className="modal-action flex items-center">
                                <button  className="  cursor-pointer bg-secondary shadow-[0px_4px_32px_0_rgba(255,193,7,0.6)] btn rounded-xl border  text-white font-medium group hover:cursor-pointer">Update Recipe</button>

                                <button type="button" className="btn  rounded-xl border border-secondary text-secondary font-semibold
          hover:cursor-pointer hover:scale-110 " onClick={closeModal}>
                                    Cancel
                                </button>
                            </div>

                </fieldset>
            </form>
            </div>
 
</dialog>
            
        </div>
    );
};

export default RecipeDetails;