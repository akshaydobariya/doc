import Carousel from "./Carousel";
import Footer from "./Footer";
import Navbar from "./Navbar";
import ProductCard from "../Product/ProductCard";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const Home = () => {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;

    //gsap animation
    const tl = gsap.timeline();

    tl.to(element, {
      y: "100vh",
      scale: 0.6,
      duration: 0,
    })
      .to(element, {
        y: "20vh",
        duration: 1,
        delay: 1,
      })
      .to(element, {
        y: "0vh",
        rotate: 360,
        scale: 1,
        duration: 0.7,
      });
  }, []);
  return (
    <>
      <div ref={elementRef}>
        <Navbar />
        <Carousel />
        <ProductCard />
        <Footer />
      </div>
    </>
  );
};
export default Home;
