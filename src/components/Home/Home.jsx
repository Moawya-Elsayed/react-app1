import React, { useEffect } from "react";

export default function Home() {
  return (
    <div className="home d-flex flex-column justify-content-center align-items-center vh-100 text-white  ">
      <img src="/public/avataaars.svg" alt="" />

      <div className="title">
        <h1 className="fs-2 fw-bold mt-4 ">START FRAMEWORK</h1>
        <div className="icon d-flex align-items-center justify-content-center mt-2">
          <div className="line left "></div>
          <i className="fa-solid fa-star mx-2"></i>
          <div className="line right"></div>
        </div>
      </div>
      <p className="py-3">Graphic Artist - Web Designer - Illustrator</p>
    </div>
  );
}
