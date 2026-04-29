import React from "react";
import "./Preview3D.css"; // Pastikan jalur ini benar
import logo from './assets/logo.png';
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate()

  return (
    <section className="background w-full h-screen mx-auto">
    <div className="tempat">

        

        <div className="canvas-container">
            <Canvas
            camera={{
                position: [100, 1000, 200], // Zoom out lebih jauh
                fov: 7, // Sudut pandang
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
                autoRotate={true}
                autoRotateSpeed={0.8}
            />
            <Room />
            </Canvas>
        </div>
    </div>
    </section>
  );
}

function Room() {
  const { scene } = useGLTF("/room.glb"); // Ganti "/backpack.glb" dengan path model 3D Anda
  return <primitive object={scene} scale={5} position={[0, -10, 0]} />;
}

export default HeroSection;