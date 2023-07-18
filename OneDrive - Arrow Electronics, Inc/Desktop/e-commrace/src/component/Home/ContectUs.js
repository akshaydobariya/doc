import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../../style/contect.css";

const ContactUs = () => {
  return (
    <div>
      <Navbar />
      <div className="contact">
        <main>
          <h1>Contact Us</h1>

          <form>
            <div>
              <label>Name</label>
              <input type="text" required placeholder="Abc" />
            </div>

            <div>
              <label>Email</label>
              <input type="email" required placeholder="Abc@xyz.com" />
            </div>
            <div>
              <label>Message</label>
              <input
                type="text"
                required
                placeholder="Tell us about your query..."
              />
            </div>

            <button type="submit">Send</button>
          </form>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default ContactUs;
