import React from "react";
import ServiceCard from "./ServiceCard";

export default function Services(){
    return(
        <section id="services" className="services">
            <h2>Our services</h2>
            <div className="serviceslist">
                <ServiceCard 
                title="Report"
                description="Locate Lost items and report"
                icon=
                {<img src="info.png"alt="Report Icon" style={{ width: "65px", height: "65px" }}
                />}/>

                <ServiceCard 
                title="Retrieve"
                description="Look for lost items"
                icon={<img src="magnifier.png"alt="Report Icon" style={{ width: "65px", height: "65px" }}
                />}/>

                <ServiceCard 
                title="Restore"
                description="Match people with their items"
                icon={<img src="delivered.png"alt="Report Icon" style={{ width: "65px", height: "65px" }}
                />}/>
            </div>
        </section>
    )
}