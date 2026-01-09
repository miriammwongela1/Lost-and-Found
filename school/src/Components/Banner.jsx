import React from "react";

function Banner({title}) {
    return(
      <section className="banner">
        <img src="./blue.jpg" alt="Banner Image" className="bannerImage"/>
        <h1 className="bannerText">{title}</h1>
      </section>
    )
}
export default Banner;