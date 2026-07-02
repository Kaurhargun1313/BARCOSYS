import React from "react";

const Section5 = () => {
  return (

    <section>
      <div className="container">

        <div className="row mb-4 justify-content-around g-4">
          <div className="col-md-6 d-flex" data-aos="flip-left">
            <div className="border p-4 flex-fill d-flex flex-column">
              <div className="icons2 mb-3">
                <i className="fa-solid fa-lock"></i>
              </div>
              <h3 className="mb-3 fw-bold">Strategic Business Intelligence</h3>
              <h6 className="mb-4 fw-normal text-secondary" style={{ textAlign: "justify" }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo. Aenean commodo ligula eget dolor.
              </h6>
              <div className="mb-3 flex-grow-1">
                <p className="mb-2">
                  <i className="tick me-3 fa-regular fa-circle-check"></i>Real-time data analytics
                </p>
                <p className="mb-2">
                  <i className="tick me-3 fa-regular fa-circle-check"></i>Automated reporting systems
                </p>
              </div>
              <div className="tick mt-auto">
                Business Solutions<i className="tick fa-solid fa-arrow-right"></i>
              </div>
            </div>
          </div>

          <div className="col-md-6 d-flex" data-aos="flip-left">
            <div className="border p-4 flex-fill d-flex flex-column">
              <div className="icons2 mb-3">
                <i className="fa-solid fa-lock"></i>
              </div>
              <h3 className="mb-3 fw-bold">Enterprise Security Framework</h3>
              <h6 className="mb-4 fw-normal text-secondary" style={{ textAlign: "justify" }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo. Aenean commodo ligula eget dolor.
              </h6>
              <div className="mb-3 flex-grow-1">
                <p className="mb-2">
                  <i className="tick me-3 fa-regular fa-circle-check"></i>Advanced encryption protocols
                </p>
                <p className="mb-2">
                  <i className="tick me-3 fa-regular fa-circle-check"></i>Multi-factor authentication
                </p>
              </div>
              <div className="tick mt-auto">
                Business Solutions<i className="tick fa-solid fa-arrow-right"></i>
              </div>
            </div>
          </div>
        </div>


        <div className="row justify-content-center justify-content-md-between align-items-stretch text-center text-lg-start g-4">
          {[
            { title: "Cloud Integration", status: "In development", color: "blue" },
            { title: "Data Management", status: "Implemented", color: "green" },
            { title: "Process Automation", status: "Implemented", color: "green" },
            { title: "AI Solutions", status: "Scheduled", color: "grey" },
          ].map((item, idx) => (
            <div key={idx} className="col-12 col-md-3 d-flex" data-aos="fade-up">
              <div className="border p-4 flex-fill d-flex flex-column justify-content-center text-center">
                <h4 className="mb-3 fw-bold">{item.title}</h4>
                <h6 className={`${item.color} mb-4 fw-bold`}>{item.status}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>



  );
};

export default Section5;
