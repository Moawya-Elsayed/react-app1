import React from "react";

export default function Contact() {
  return (
    <div className="contact  text-center pb-5 ">
      <div className="title">
        <h1 className="fs-2 fw-bold mt-4">CONTACT SECTION</h1>

        <div className="icon d-flex align-items-center justify-content-center mt-3">
          <div className="line left"></div>
          <i className="fa-solid fa-star mx-2"></i>
          <div className="line right"></div>
        </div>
      </div>

      <form className="contact-form mx-auto mt-5">
        <div className="field">
          <input type="text" required placeholder="" />
          <label>userName</label>
        </div>

        <div className="field">
          <input type="text" required placeholder="" />
          <label>userAge</label>
        </div>

        <div className="field">
          <input type="email" required placeholder="" />
          <label>userEmail</label>
        </div>

        <div className="field">
          <input type="password" required placeholder="" />
          <label>userPassword</label>
        </div>
        <div className="button">
            <button className="btn btn-info text-white">send Message</button>
        </div>
      </form>
    </div>
  );
}
