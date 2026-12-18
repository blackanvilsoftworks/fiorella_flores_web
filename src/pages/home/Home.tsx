import Hero from '../../components/home/hero/Hero';
import AboutUs from '../../components/home/about_us/AboutUs';
import Features from '../../components/home/features/Features';
import Products from '../../components/home/products/Products';
import HowToOrder from '../../components/conditions/HowToOrder';
import Contact from '../../components/contact/Contact';
import './Home.scss';

const Home = () => {
    return (
        <main className="home-page">
            <Hero />
            <AboutUs />
            <Features />
            <Products />
            <HowToOrder />
            <Contact />
        </main>
    );
};

export default Home;