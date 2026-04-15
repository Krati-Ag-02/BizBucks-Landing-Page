import { useState } from "react";
import "./styles.css";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.name || /\d/.test(form.name)) return "Invalid name";
    if (!/\S+@\S+\.\S+/.test(form.email)) return "Invalid email";
    if (!/^\d{10}$/.test(form.phone)) return "Invalid phone";
    if (!form.service) return "Select a service";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validate();

    if (error) {
      alert(error);
      return;
    }

    console.log(form);
    setSuccess("Thank you! We will contact you shortly.");
  };

  return (
    <section id="contact" className="contact">
      <h2>Get in Touch</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Full Name" onChange={handleChange} />
        <input name="email" placeholder="Email Address" onChange={handleChange} />
        <input name="phone" placeholder="Phone Number" onChange={handleChange} />

        <select name="service" onChange={handleChange}>
          <option value="">Select Service</option>
          <option>SEO Optimization</option>
          <option>Social Media Marketing</option>
          <option>Google Ads</option>
        </select>

        <textarea name="message" placeholder="Message" onChange={handleChange} />

        <button type="submit">Submit</button>
      </form>

      {success && <p style={{ color: "green", marginTop: "10px" }}>{success}</p>}
    </section>
  );
};

export default ContactForm;