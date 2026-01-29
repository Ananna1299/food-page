
import Banner from './Banner/Banner';
import AboutUs from './AboutUs/AboutUs';
import OurRecipes from './OurRecipes/OurRecipes';
import { useOutletContext } from 'react-router';
import Loading from '../../Components/Loading/Loading';
import Footer from '../Shared/Footer/Footer';

const Home = () => {
     const { recipes, loading } = useOutletContext();
     if (loading===true){
        return <Loading></Loading>
     }
     //console.log(recipes)
    


    return (
        <div>
            <Banner></Banner>
            <AboutUs></AboutUs>
            <OurRecipes recipes={recipes} ></OurRecipes>
            <Footer></Footer>
            
        </div>
    );
};

export default Home;