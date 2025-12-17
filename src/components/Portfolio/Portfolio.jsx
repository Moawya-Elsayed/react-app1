import React, { useState } from "react";
import Container from "react-bootstrap/Container";

export default function Portfolio() {
  const [selectedImg, setSelectedImg] = useState(null);

  const images = [
    "/poert1.png",
    "/port2.png",
    "/port3.png",
    "/poert1.png",
    "/port2.png",
    "/port3.png",
  ];

  const handleClick = (img) => {
    setSelectedImg(img);
  };

  const closeLightbox = () => {
    setSelectedImg(null);
  };

  return (
    <div className="protfolio text-center">
      <div className="title">
        <h1 className="fs-2 fw-bold mt-4">PROTFOLIO COMPONENT</h1>
        <div className="icon d-flex align-items-center justify-content-center mt-3">
          <div className="line left"></div>
          <i className="fa-solid fa-star mx-2"></i>
          <div className="line right"></div>
        </div>
      </div>

      <div className="data pb-4">
        <Container>
          <div className="row g-5">
            {images.map((img, index) => (
              <div key={index} className="col-lg-4">
                <div className="inner">
                  <div
                    className="image rounded-4"
                    onClick={() => handleClick(img)}
                  >
                    <img
                      src={img}
                      className="w-100 rounded-4"
                      alt={`portfolio-${index}`}
                    />
                    <div className="layer rounded-4">
                      <i className="fa-solid fa-plus"></i>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {selectedImg && (
        <div className="lightbox" onClick={closeLightbox}>
          <img src={selectedImg} className="lightbox-img" alt="selected" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}
