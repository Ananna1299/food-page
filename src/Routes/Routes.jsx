import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import RootLayout from "../Layouts/RootLayout";
import AddRecipe from "../Pages/AddRecipe/AddRecipe";
import ErrorPage from "../Components/ErrorPage/ErrorPage";
import RecipeDetails from "../Layouts/RecipeDetails";





export const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage></ErrorPage>,
    Component:RootLayout,
    children:[
    { 
        index: true, 
        Component: Home
    },
    {
        path:"add-food",
        Component:AddRecipe
    },
    {
    path: "recipe-details/:id",
    element:<RecipeDetails></RecipeDetails>
    
  }
    ]
  }
  
]);