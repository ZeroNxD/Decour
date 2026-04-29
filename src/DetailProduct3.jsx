import React from "react";
import "./DetailProduct3.css"; // Pastikan jalur ini benar
import logo from './assets/logo.png';
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useNavigate } from 'react-router-dom';

const DetailProduct3 = () => {
  const navigate = useNavigate()

  return (
    <section className="background w-full h-screen mx-auto">
    <div className="tempat">
      <div className="hero-container2">
        <header className="header">
          <img className = "logo" src={logo} alt="logos" />
          <p >DECOUR</p>  
        </header>

      <div className="border-box">
        <div className="content">
            <button className="Content10" onClick={() => navigate('/viewProduct')}> {'<- View Product'}</button>

            <h1 className="Main-Content">Scroll Banner</h1>
            <p className="paragraph-product">
              Dekorasi modern yang dirancang khusus untuk memperindah dan mempercantik ruangan dengan gaya minimalis dan estetis. Produk ini juga terbuat
              dari bahan-bahan berkualitas seperti flexy, kanvas, dan kain yang menghadirkan sentuhan artistik pada dinding ruangan anda agar lebih hidup
              dan berkarakter sesuai diri anda.
            </p>
            <p className="paragraph-product2">
              Produk ini bisa kamu custom namun khusus untuk material seperti flexy dan kanvas sedangkan untuk bahan kain kami sudah menyediakan beberapa
              template atau design yang tidak kalah keren dan bagus. Pemasangan dari produk ini juga tidak ribet yaitu tinggal kamu gantung saja diruangan kamu.
            </p>

            <p className="paragraph-product2">
              Untuk Ciri-ciri dari Produk ini:
              <p className="paragraph-product3">
                - Bersifat Custom (khusus pemesanan materi flexy/canvas). Untuk kain tidak ada custom.
              </p>
              <p className="paragraph-product3">
                - Untuk ukuran poster dengan bahan kain adalah 25cm x 70 cm. Sedangkan untuk bahan flexy memiliki ukuran 45cmx90cm.
              </p>
              <p className="paragraph-product3">
                - Material Poster menggunakan bahan berkualitas seperti flexy, kanvas dan kain yang membuatnya tahan lama
              </p>
            </p>

          {/* <a href="#" className="Show-3d-btn">
            See it's 3D Model in Room!
          </a> */}

        </div>
      </div>

      </div>
    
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
          <ScrollBanner />
        </Canvas>
      </div>
    </div>
    </section>
  );
}

function ScrollBanner() {
  const { scene } = useGLTF("/scrollBanner4.glb"); // Ganti "/backpack.glb" dengan path model 3D Anda
  return <primitive object={scene} scale={0.3} position={[30, 15, 0]} />;
}

export default DetailProduct3;