import React from "react";
import "./App.css"; // Pastikan jalur ini benar
import logo from './assets/logo.png';
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate()

  return (
    <section className="background w-full h-screen mx-auto">
    <div className="tempat">
    <div className="hero-container">
      <header className="header">
      <img className = "logo" src={logo} alt="logos" />
      <p data-aos="fade-right" data-aos-duration="1400">DECOUR</p>  
      </header>
      <div className="content">
        <div className="text-content">
          <h1>3D Visualization</h1>
          <h3>Easily Find the Perfect Size for Your Room Decoration with 3D design model</h3>

          
          <button className="shop-now-btn" onClick={() => navigate('/viewProduct')}>View Product</button>
          <button className="shop-now-btn" onClick={() => navigate('/AboutUs')}>About Us</button>
        </div>
        <div className="color-options">
          <span className="color beige"></span>
          <span className="color dark"></span>
          <span className="color blue"></span>
        </div>
      </div>
    </div>
    
    <div className="canvas-container2">
        <Canvas
          camera={{
            position: [200, 400, 400], // Zoom out lebih jauh
            fov: 50, // Sudut pandang
            near: 0.1, // Jarak terdekat
            far: 1000, // Jarak terjauh
        }}>
          {/* Tambahkan Model 3D */}
          <ambientLight intensity={0.8} />
          <directionalLight position={[13, 20, 5]} />
          <OrbitControls 
            enableZoom={true} 
            minDistance={200} // Jarak minimal kamera ke objek
            maxDistance={400} // Jarak maksimal kamera ke objek
            minPolarAngle={Math.PI / 4} // Batas bawah (45°)
            maxPolarAngle={Math.PI / 2} // Batas atas (90°)
            minAzimuthAngle={-Math.PI / 10} // Batas kiri (-45°)
            maxAzimuthAngle={Math.PI / 2} // Batas kanan (45°)
            autoRotate={true}
            autoRotateSpeed={0.8}
          />
          <RuanganModel />
        </Canvas>
      </div>
      </div>
    </section>
  );
}

function RuanganModel() {
  const { scene } = useGLTF("/Ruangan.glb"); // Ganti "/backpack.glb" dengan path model 3D Anda
  return <primitive object={scene} scale={0.3} position={[0, -50, 0]} />;
}

export default HeroSection;