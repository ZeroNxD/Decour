import React from "react";
import ReactDOM from "react-dom/client"; // Impor dari react-dom/client
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import HeroSection from "./App.jsx";
import ViewProduct from "./viewProduct.jsx";
import AboutUs from "./AboutUs.jsx";
import DetailProduct1 from "./DetailProduct1.jsx";
import DetailProduct2 from "./DetailProduct2.jsx";
import DetailProduct3 from "./DetailProduct3.jsx";

const Main = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HeroSection />}/>
        <Route path="/viewProduct" element={<ViewProduct />}/>
        <Route path="/AboutUs" element={<AboutUs />}/>
        <Route path="/DetailProduct1" element={<DetailProduct1 />}/>
        <Route path="/DetailProduct2" element={<DetailProduct2 />}/>
        <Route path="/DetailProduct3" element={<DetailProduct3 />}/>
        {/* <Route path="/viewDetail" element={<ViewDetail />}/> */}
      </Routes>
    </Router>
  );
};

<script src="https://unpkg.com/aos@next/dist/aos.js"></script>

// Gunakan createRoot dari react-dom/client
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Main />);
