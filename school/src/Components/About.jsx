import React from "react";
import { useNavigate } from "react-router-dom";

function AboutUs(){
    const navigate = useNavigate();
 
    return(
        <section className="container">
      <h2 className="title">Who We Are</h2>
      <p className="text">
        We help students reconnect with their missing items quickly and easily.
      </p>

      <button 
        className="summaryButton"
        onClick={() => navigate("/more")}
      >
        Read More
      </button>
    </section>
    )
}

export default AboutUs;