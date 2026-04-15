import "./styles.css";

const ServicesSection = () => {
  return (
    <section id="services" className="services">
      <h2>Our Services</h2>

      <div className="service-container">
        <div className="card">
          <h3>Performance Marketing</h3>
          <p>ROI-focused campaigns that drive measurable business growth.</p>
        </div>

        <div className="card">
          <h3>Creative Strategy & Social Media</h3>
          <p>Content and campaigns designed for engagement and conversions.</p>
        </div>

        <div className="card">
          <h3>SEO & Content</h3>
          <p>Data-driven SEO strategies for long-term organic growth.</p>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;