import React from "react";

function Contact() {
    return (
        <div className="contact-container">

        <h2 className="contact-title">Contact Us</h2>
        <p className="contact-desc">
            Silakan hubungi kami untuk kerja sama atau pertanyaan lainnya.
        </p>

        <div className="contact-wrapper">

            {/* LEFT - INFO */}
            <div className="contact-info">
            <h4>Get in Touch</h4>
            <p>Email: Dila2312@gmail.com</p>
            <p>Phone: +62 81260884155</p>
            <p>Location: Jakarta Selatan</p>
            </div>

            {/* RIGHT - FORM */}
            <form className="contact-form">
            
            <input type="text" placeholder="Nama" />
            <input type="email" placeholder="Email" />
            <textarea placeholder="Pesan" rows="5"></textarea>

            <button type="submit">Kirim Pesan</button>

            </form>

        </div>

        </div>
    );
    }

export default Contact;