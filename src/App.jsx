import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Product from "./components/Product.jsx";
import About from "./components/AboutUs.jsx";
import Services from "./components/Services.jsx";
import Review from "./components/Review.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Product />
      <About />
      <Services />
      <Review />
      <Contact />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}

export default App;
