import React from "react";
import "./DetailProduct1.css"; // Pastikan jalur ini benar
import logo from './assets/logo.png';
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useNavigate } from 'react-router-dom';

const DetailProduct1 = () => {
  const navigate = useNavigate()

  return (
    <section className="background w-full h-screen mx-auto">
    <div className="tempat">
      <div className="hero-container">
        <header className="header">
          <img className = "logo" src={logo} alt="logos" />
          <p >DECOUR</p>  
        </header>

      <div className="border-box">
        <div className="content">
            <button className="Content10" onClick={() => navigate('/viewProduct')}>{'<- View Product'}</button>

            <h1 className="Main-Content">Poster Kayu</h1>
            <p className="paragraph-product">
              Poster yang terbuat dari bahan kayu pilihan yang dipilih dan diproses dengan hati-hati membuatnya jadi lebih tahan lama
              sekaligus ramah lingkungan. Poster ini menawarkan kombinasi antara desain modern sekaligus sifat kehangatan dan kealamian yang dimiliki oleh kayu.
            </p>
            <p className="paragraph-product2">
              Desainnya yang sederhana juga sangat ideal sebagai hiasan dinding anda yang ada dalam rumah, kantor, bahkan ruang kerja.
            </p>

            <p className="paragraph-product2">
              Selain sebagai hiasan dinding, kamu juga bisa memberikan sebagai sebuah hadiah untuk rekan-rekan anda, karena poster kayu ini
              bisa di-CUSTOM jadinya bisa disesuaikan dengan preferensi yang anda mau.
            </p>

            <p className="paragraph-product2">
              Untuk Ciri-ciri dari Produk ini:
              <p className="paragraph-product3">
                - Satu set poster kayu akan terdiri dari 5 frame
              </p>
              <p className="paragraph-product3">
                - Masing-masing frame berukuran: 15cmx20cm (2pcs), 15cmx30cm (2pcs) dan 15cmx40cm (1pcs)
              </p>
              <p className="paragraph-product3">
                - Produk dicetak dengan bahan Chromo dengan bahan kayu MDF selebar 5mm dan free edit jikalau anda pengen melihat desainnya dulu.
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
  const { scene } = useGLTF("/poster_kayu.glb"); // Ganti "/backpack.glb" dengan path model 3D Anda
  return <primitive object={scene} scale={0.3} position={[0, 0, 0]} />;
}

export default DetailProduct1;