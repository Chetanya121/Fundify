import React from "react";
import ChildImage from "./assets/whyUsSection-happyKids.jpg";
import styles from "./styles/whyUsSection.module.css";

const WhyUs = () => {
  return (
    <React.Fragment>
      <div className="row col-12">
        <div className={`col-md-8 ${styles.whyUs}`}>
          <h1 className={styles.header}>Why us ?</h1>
          <p className={styles.para}>
            Fundify is a cutting-edge investment platform that democratizes startup investing,
            making it accessible to everyone with as little as $1. It breaks financial barriers 
            by pooling member funds to offer equal investment opportunities to all investors, 
            regardless of their capital size. Fundify uses experienced ProAdvisors to carefully 
            source and vet promising startups, ensuring high-quality investment options. 
            The platform provides a simple, transparent, and fully-managed experience, allowing 
            users to build diversified portfolios with direct ownership in innovative early-stage 
            companies. Fundify’s mission is to empower individuals to participate in startup growth 
            and financial success previously limited to the wealthy.
          </p>
        </div>
        <div className="col-md-4">
          <img className={styles.image} src={ChildImage} alt="HappyKids" />
        </div>
      </div>
    </React.Fragment>
  );
};

export default WhyUs;
