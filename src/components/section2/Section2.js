import React from "react";
import { Col } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import img2 from '../../assets/b1.png'
import img3 from '../../assets/b4.png'
import img4 from '../../assets/b3.png'

const Section2 = () => {
  return (
    <div className="container-fluid Bg2">
      <div className="container ">
        <div className="row mb-3">

          <div className="col-lg-6 col-12">
            <div
              className="d-flex flex-column justify-content-center align-items-left"
              style={{ paddingright: "32px" }}
            >
              <div className="title text-blue-custom fs-6 font-weight-700 border-light">
                ABOUT BARCOSYS{" "}
              </div>
              <div className="h11 fs-lg-1" data-aos="fade-up-right">
                Infinite Solutions, <span style={{ color: '#5081b0' }}>One Source</span>
              </div>
              <div className="abouttxt " style={{ textAlign: "justify" }} data-aos="fade-up-right">
                BARCOSYS Software India Pvt. Ltd. is a team of dynamic professionals who are experts in the field of software as well as other IT-based services. Having an experience of more than 10+ years in the field, we are a troop that is efficient in dealing with all software-related issues. Handling software and IT services are our passion, and we are known in the industry for providing top-notch software solutions.
              </div>
              <div className="abouttxt2" style={{ textAlign: "justify" }} data-aos="fade-up-right">
                We have experts in the field of web development, software development, IT management, marketing as well as branding. Our team believes in following the policy of 'understanding, formulating, and delivering.' These three steps help us in performing to our best and delivering successful results to our clients.
              </div>
              <div className="container py-4" data-aos="fade-up-right">
                <div className="row g-4">
                  <div className="col-12 col-md-6 " >
                    <div className="stat-card">
                      <div className="tealpart text-blue-custom">500+</div>
                      <div className="greypart">Projects Completed</div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="stat-card">
                      <div className="tealpart text-blue-custom">98%</div>
                      <div className="greypart">Client Satisfaction</div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="stat-card">
                      <div className="tealpart text-blue-custom">10+</div>
                      <div className="greypart">Service Location</div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="stat-card">
                      <div className="tealpart text-blue-custom">10+</div>
                      <div className="greypart">Years Experience</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
          <div className="col-lg-6 col-12" data-aos="fade-up-left">
            <img className="img-fluid rounded w-100" src={img2} alt=".." />


            <div className="row mt-4 gx-2">
              <div className="col-6">
                <img className="img-fluid rounded w-100" src={img3} alt=".." />
              </div>
              <div className="col-6">
                <img className="img-fluid rounded w-100" src={img4} alt=".." />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  );
};

export default Section2;
