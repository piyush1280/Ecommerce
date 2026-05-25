import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact">
      <h1>Contact Us</h1>

      <form className="contact-form">
        <input type="text" placeholder="Enter Name" />

        <input type="email" placeholder="Enter Email" />

        <textarea placeholder="Your Message"></textarea>

        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default Contact;