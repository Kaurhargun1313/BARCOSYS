import React from "react";
import IMG12 from "../../assets/barcosys-digital-blog.webp";
import IMG133 from "../../assets/barcosys-ai-blog.webp";
import IMG134 from "../../assets/barcosys-blockchain-blog.webp";
import { Container } from "react-bootstrap";
const Pricing = () => {
  return (
    <section>
      <Container className="gap-2 mt-5">
        <div className='section8  mt-4 pt-5 d-flex flex-column justify-content-center align-items-center'>
          <h2 className='title2'>OUR BLOGS</h2>
          <p className='txt text-muted pb-5'>Blogs</p>

        </div>
        <div className="row g-3">
          <div className="col-12 col-md-12 col-lg-4" data-aos="fade-up">
            <div className="card h-100">
              <div className="card-body p-1">
                <div>
                  <img src={IMG12} className="card-img mt-4" alt="..." />
                </div>
                <p className="f1 card-text text-secondary py-1" style={{ textAlign: "justify" }}>
                  <i class="fa-solid fa-calendar"></i>February 23, 2024
                </p>
                <h4 className="card-title fw-bold">Transforming Your Business with Digital Marketing: How Barcosys Elevates Your Branding Game</h4>
                <p className="f1 card-text text-secondary" style={{ textAlign: "justify" }}>
                  In today's dynamic business landscape, embracing digital marketing is no longer an option; it's a necessity. At Barcosys, we understand the transformative power of digital marketing and how it can redefine your business, amplifying your reach, engagement, and overall success.
                </p>
                <p className="card-text fw-bold p-0 m-1 text-blue-custom">
                  Read more<i class="fa-solid fa-arrow-right"></i></p>
              </div>

            </div>
          </div>

          <div className="col-12 col-md-12 col-lg-4" data-aos="fade-up">
            <div className="card h-100">
              <div className="card-body p-1">
                <div>
                  <img src={IMG133} className="card-img mt-4" alt="..." />
                </div>
                <p className="f1 card-text text-secondary py-1" style={{ textAlign: "justify" }}>
                  <i class="fa-solid fa-calendar"></i>February 15, 2024
                </p>
                <h4 className="card-title fw-bold">Revolutionize and Thrive: Unleashing Company Growth with AI Strategies by Barcosys</h4>
                <p className="f1 card-text text-secondary" style={{ textAlign: "justify" }}>
                  AI isn't just a buzzword; it's a game-changer. It has the potential to transform every facet of your company, from operations to customer engagement. Barcosys, with its expertise in AI solutions, guides you through the maze of possibilities, helping you navigate the AI landscape strategically.
                </p>
                <p className="card-text fw-bold p-0 m-1 text-blue-custom">
                  Read more<i class="fa-solid fa-arrow-right"></i></p>
              </div>

            </div>
          </div>

          <div className="col-12 col-md-12 col-lg-4" data-aos="fade-up">
            <div className="card h-100">
              <div className="card-body p-1">
                <div>
                  <img src={IMG134} className="card-img mt-4" alt="..." />
                </div>
                <p className="f1 card-text text-secondary py-1" style={{ textAlign: "justify" }}>
                  <i class="fa-solid fa-calendar"></i>January 25, 2024
                </p>
                <h4 className="card-title fw-bold">Empower Tomorrow: A Guide to Blockchain and Smart Contracts with Barcosys</h4>
                <p className="f1 card-text text-secondary" style={{ textAlign: "justify" }}>
                  Blockchain technology has transcended its origins in cryptocurrencies and is now recognized as a transformative force across various industries. At Barcosys, we believe in unlocking the full potential of blockchain, offering a step-by-step guide on developing robust blockchain platforms and deploying smart contracts.
                </p>
                <p className="card-text fw-bold p-0 m-1 text-blue-custom">
                  Read more<i class="fa-solid fa-arrow-right"></i></p>
              </div>

            </div>
          </div>
        </div>
      </Container>
    </section>



  );
};

export default Pricing;
