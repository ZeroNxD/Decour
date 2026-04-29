import React from "react";
import { Link } from "react-router-dom";
import "./AboutUs.css";
import whatsapp from './assets/whatsapp-icon.png';
import instagram from './assets/instagram-icon.png';
import gambar from './assets/gambar.png';

const AboutUs = () => {
  return (

    <section className="background w-full h-screen mx-auto">
    <div className="about-us-container">
        <nav className="navbar">
            <Link to="/" className="home-link">{'<- Home Page'}</Link>
        </nav>

      <div className="about-us-content">
        <h1>ABOUT US</h1>
        <p>
          Pada website kami percaya bahwa design interior yang sempurna dimulai dengan ukuran yang tepat. 
          Dengan teknologi 3D yang canggih, kami akan membantu anda merencanakan dan menata dekorasi kamar 
          dengan baik. Kami memudahkan Anda untuk melihat bagaimana setiap elemen akan terlihat di ruang Anda, 
          memastikan bahwa setiap pilihan dekorasi sesuai dengan ukuran dan gaya yang diinginkan. Temukan cara 
          baru untuk menciptakan ruang yang nyaman dan fungsional, hanya dengan beberapa klik!
        </p>
        <div className="bottom-content">
          <div className="contact-info">
            <a href="https://instagram.com/Decou_rr" target="_blank" rel="noopener noreferrer">
              <img src={instagram} alt="Instagram" className="icon" /> @Decou_rr
            </a>
            <a href="https://wa.me/6281211137770" target="_blank" rel="noopener noreferrer">
              <img src={whatsapp} alt="WhatsApp" className="icon" /> +62 812 1113 7770
            </a>
          </div>

            <img className="gambar-sosmed" src={gambar} alt="gambar" />
        </div>
      </div>
    </div>
    </section>
  );
};

export default AboutUs;
