import React from "react";
import { Col } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import img1 from '../../assets/illustration-15.webp'
import BackgroundImage from "../../assets/dd.png";


const Section1 = () => {
  return (
    <div
      className="container-fluid mainBg"
      style={{
        fontFamily: "'Ubuntu', sans-serif",
        backgroundImage: `url(${BackgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container ps-5">
        <div className="row align-items-center flex-wrap-reverse">

          <div className="col-lg-6 mb-4 mb-lg-0" data-aos="fade-up-right">
            <h2 className=" text-dark  display-6 fw-bold ">IT Services Designed For</h2>
            <h1 className=" text-light display-1 fw-bold ">Your Company</h1>
            <p className="lead fs-5 text-light">
              Strategic Solutions, Seamless Software: Unleash Potential with us
            </p>

            <div className="d-flex flex-wrap font-custom-color align-items-center gap-3 mt-4">
              <button type="button" className="btn text-blue-custom-bg fw-normal text-light px-4 py-3">
                FREE CONSULTATION
              </button>
              <button type="button" className="btn d-flex align-items-center text-light fw-normal px-4 py-3">
                <i className="fa-regular text-dark fa-circle-play me-2 playbtn"></i>
                HOW WE WORK
              </button>
            </div>


            <div className="d-flex flex-wrap gap-4 mt-5">
              <div className="text-start">
                <h3 className="fs-2 mb-1 fw-light text-green-custom">500+</h3>
                <small className="text-light text-sm">Projects Completed</small>
              </div>
              <div className="text-start">
                <h3 className="fs-2 mb-1 fw-light text-green-custom">98%</h3>
                <small className="text-light text-sm">Client Satisfaction</small>
              </div>
              <div className="text-start">
                <h3 className="fs-2 mb-1 fw-light text-green-custom">24/7</h3>
                <small className="text-light text-sm">Support Available</small>
              </div>
            </div>
          </div>

          
        </div>
      </div>
    </div>

  );
};

export default Section1;
