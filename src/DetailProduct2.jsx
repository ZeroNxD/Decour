import React from "react";
import "./DetailProduct1.css"; // Pastikan jalur ini benar
import logo from './assets/logo.png';
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useNavigate } from 'react-router-dom';

const DetailProduct2 = () => {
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
            <button className="Content10" onClick={() => navigate('/viewProduct')}>{'<- View Product'}</button>

            <h1 className="Main-Content">Poster Fiber</h1>
            <p className="paragraph-product">
              Poster Fiber yang dibuat dengan bahan Fiber Premium dan MDF yang membuatnya jadi tahan akan kelembapan yang bikin Poster ini jadi tahan lama
              baik dalam cuaca panas/lembab. 
            </p>
            <p className="paragraph-product2">
              Desainnya unik dan artistik cocok untuk berbagai tema ruangan baik itu kamar tidur, kantor, ruang tamu dan sebagainya membuat jadi opsi
              lain juga yang bisa dipakai sebagai hiasan dinding yang elegan dan estetik. Belum lagi kamu juga custom atau memilih design kamu sendiri
              sehingga posternya jadi lebih bisa disesuaikan dengan kemauan dan selera kamu.
            </p>

            <p className="paragraph-product2">
              Untuk Ciri-ciri dari Produk ini:
              <p className="paragraph-product3">
                - Bisa memilih antara ukuran 20cmx30cm atau 30cmx40cm
              </p>
              <p className="paragraph-product3">
                - Posternya tinggal cetak foto saja lalu diberikan bingkai fiber tanpa membutuhkan paku jadi tinggal ditempel.
              </p>
              <p className="paragraph-product3">
                - Material Frame berupa Fiber Premium dan MDF
              </p>

              <p className="paragraph-product3">
                - Material Printing berupa Laser Printer High Resolution dan akan dilaminasi dengan Doft/Glossy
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
          <PosterKayu />
        </Canvas>
      </div>
    </div>
    </section>
  );
}

function PosterKayu() {
  const { scene } = useGLTF("/poster_fiber1.glb"); // Ganti "/backpack.glb" dengan path model 3D Anda
  return <primitive object={scene} scale={0.3} position={[0, 0, 0]} />;
}

export default DetailProduct2;