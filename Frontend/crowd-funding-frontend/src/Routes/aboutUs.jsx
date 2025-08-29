import React from "react";
import NavBar from "../Components/navbar_notLanding";
import ScrollToTop from "../Components/scrollToTop";
import aboutUsIIITM from "../Components/assets/aboutUs-iiitm.png";
import styles from "../Components/styles/aboutUs.module.css";

const AboutUs = () => {
  return (
    <React.Fragment>
      <NavBar />
      <ScrollToTop />
      <div className={styles.container}>
        <h1 className={styles.header}>About Us</h1>
        <div className={styles.imageContainer}>
          <img
            className={styles.image}
            src={aboutUsIIITM}
            alt="aboutUs- IIITM Block View"
          />
        </div>
        <p className={styles.content}>
          <br />
          Welcome to Fundify, your trusted partner in turning great ideas into reality.
          We are a tech-driven crowdfunding platform dedicated to empowering innovators, creators, and 
          entrepreneurs by connecting them with a passionate community of supporters.
          <br />
          <br />
          At Fundify, we envision a world where creativity and innovation know 
          no bounds. We strive to be the bridge that connects visionary ideas with the 
          resources they need to thrive, fostering a global community of changemakers.
          <br />
          <br />
          Our mission is to democratize fundraising by providing an accessible, transparent,
          and secure space where projects of all sizes can gain the financial backing they
          need to succeed. Whether you’re launching a startup, funding a creative venture,
          or championing a cause, Fundify is here to help you raise, engage, and grow.
          <br />
          Built on cutting-edge technology and fueled by a commitment to community, 
          we believe that together, we can build a future where everyone has the chance to
          make an impact. Join us in supporting ideas that inspire change and drive progress.
          <br />
        </p>
      </div>
    </React.Fragment>
  );
};

export default AboutUs;
