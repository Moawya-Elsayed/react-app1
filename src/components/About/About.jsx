import React from "react";

export default function About() {
  return (
    <div className="about d-flex flex-column justify-content-center align-items-center vh-100 text-white">
      <div className="title text-center ">
        <h1 className="fs-2 fw-bold mt-4 ">ABOUT COMPONENT</h1>
        <div className="icon d-flex align-items-center justify-content-center mt-3  ">
          <div className="line left"></div>
          <i className="fa-solid fa-star mx-2"></i>
          <div className="line right"></div>
        </div>
      </div>

      <div className="container mt-3">
        <div className="row justify-content-center ">
            <div className="col-lg-6 ">
                <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            </div>
            
            <div className="col-lg-6 ">
                <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            </div>


        </div>

      </div>
    </div>
  );
}
