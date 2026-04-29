import React from "react";
import "./product.css";
import logo from './assets/logo.png';
import posterKayu from './assets/Kayu.png';
import scrollbanner from './assets/Scroll.jpg';
import posterfiber from './assets/PosterFiber.jpg';
import { useNavigate } from 'react-router-dom';

const ViewProduct = () => {
    const navigate = useNavigate()

    return (
    <section className="background w-full h-screen mx-auto">
          <header className="header">
            <img className = "logo" src={logo} alt="logos" />
            <p>DECOUR</p>  
            </header>
        <div className="container">
      <div className="AllCard">
      <div className="card">
            <img className="card-image" src={posterKayu} alt="PosterKayu"></img>
            <h2 className="card-title">Wooden Poster</h2>
            <p className="card-text">A poster printed or engraved on wooden material, offering a natural and vintage aesthetic, perfect for unique decoration or branding.</p>
            <button className="shop-now-btn1" onClick={() => navigate('/DetailProduct1')}>View Detail</button>
       </div> 

       <div className="card">
            <img className="card-image" src={posterfiber} alt="Poster Fiber"></img>
            <h2 className="card-title">Fiber Poster</h2>
            <p className="card-text">A poster made from synthetic or natural fiber materials, providing extra strength and weather resistance, ideal for outdoor use or exhibitions.</p>
            <button className="shop-now-btn1" onClick={() => navigate('/DetailProduct2')}>View Detail</button>
       </div> 

       <div className="card">
            <img className="card-image" src={scrollbanner} alt="Scroll Banner"></img>
            <h2 className="card-title">Scroll Banner</h2>
            <p className="card-text">A poster printed on fabric material, known for its flexibility, durability, easy to be stored, and easy to move.</p>
            <button className="shop-now-btn1" onClick={() => navigate('/DetailProduct3')}>View Detail</button>
       </div> 
       </div>
       <button className="Home-btn" onClick={() => navigate('/')}>Home Page</button>
      </div>
      
    </section>
    );
  };
  
  export default ViewProduct;