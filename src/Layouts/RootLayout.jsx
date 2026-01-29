import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router';

const RootLayout = () => {
    const [recipes,setRecipes]=useState([])
    const [loading,setLoading]=useState(true)
    
        useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then(res => res.json())
      .then(data => {
        setRecipes(data.recipes);
        setLoading(false);
      });
  }, []);
    return (
        <div>
            <Outlet context={{ recipes, setRecipes, loading }}></Outlet>
            
        </div>
    );
};

export default RootLayout;