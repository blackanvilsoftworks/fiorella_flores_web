import Hero     from "../../components/home/hero/Hero";
import AboutUs  from "../../components/home/about_us/AboutUs";
import Features from "../../components/home/features/Features";
// import Products from "../../components/home/products/Products";
import Payments from "../../components/home/conditions/Payments";
import Shipping from "../../components/home/conditions/Shipping";
// import Contact  from "../../components/home/contact/Contact";

const Home = () => {
    return (
        <>
            <Hero />
            <AboutUs />
            <Features />
            {/* <Products /> */}
            <Payments />
            <Shipping />
            {/* <Contact /> */}
        </>
    );
};
export default Home;