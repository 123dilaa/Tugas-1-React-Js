import React from "react";

function Home() {
    return (
    <div className="hero-container">

      {/* LEFT */}
    <div className="hero-left">
        <span className="badge">Student of Sekolah Tinggi Teknologi Terpadu Nurul Fikri</span>

        <h1>
            Hi, I'm <br /> <br />
            <span className="highlight">Siti Fadila</span>
        </h1>

        <h3>Student Frontend Developer</h3>

        <p>
        Saya belajar membuat website modern untuk memahami cara membangun tampilan 
        yang menarik, responsif, dan interaktif menggunakan HTML, CSS, JavaScript, 
        serta framework seperti React. Saya juga mulai mempelajari backend agar 
        bisa menjadi fullstack developer.
        </p>

        <div className="hero-buttons">
            <button className="btn-dark">this Github</button>
            <button className="btn-light">@123dila</button>
            </div>
        </div>

        {/* RIGHT */}
        <div className="hero-right">
        <img src="/pict-1.png" alt="profile" />
        </div>

        </div>
    );
}

export default Home;