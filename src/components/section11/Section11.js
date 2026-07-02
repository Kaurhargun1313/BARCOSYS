import React from 'react'
import img2 from '../../assets/img5.webp'

const Section11 = () => {
    return (
        <div className="">
            <div className='px-3 py-4 d-flex flex-column justify-content-center align-items-center'>
                <h2 className='title2 data-aos="fade-up"'>SERVICES</h2>
                <h6 className='txt text-secondary text-center text-wrap' data-aos="fade-up">For your very specific business,
                    we have highly-tailored IT solutions.</h6>
            </div>
            <div className="container-fluid Bg2">
                <div className="container ">
                    <div className="row mb-3">
                        <div className="col-lg-6 col-12 " >
                            <div
                                className="d-flex flex-column justify-content-center align-items-left" data-aos="fade-up-right"
                                style={{ paddingright: "32px" }}
                            >
                                <div className="title text-blue-custom fs-6 font-weight-700 border-light" data-aos="fade-up-right"><i className="me-2 fa-solid fa-star"></i>
                                    WHAT WE PROVIDE{" "}
                                </div>
                                <div className="h11  fs-lg-1" data-aos="fade-up-right">
                                    Transforming Ideas into Outstanding Results
                                </div>
                                <div className="abouttxt text-secondary" data-aos="fade-up-right" style={{ textAlign: "justify" }}>
                                    We believe in crafting exceptional experiences that drive meaningful growth for your business. Our dedicated team combines creativity with technical excellence to deliver solutions that make a difference.
                                </div>
                                <form className="d-flex justify-content-left align-items-left pt-1 " data-aos="fade-right" style={{ flexWrap: "wrap" }} >
                                    <button type="button" className=" bttn btn-primary mb-3 pt-3 pb-3 ps-4 pe-4 text-blue-custom-bg fw-bold border-light" >Explore our work</button>
                                </form>

                            </div>

                        </div>
                        <div className="col-lg-6 col-12"><img className="img-fluid rounded" src={img2} alt=".." />

                        </div>
                        <div className="container-fluid py-5">
                            <div className="row g-4">
                                <div className="col-12 col-md-4">
                                    <div className="border stat-card h-100 p-3 d-flex flex-column justify-content-between">
                                        <div>
                                            <div className="number square-box text-start mb-2">01</div>
                                            <div className="blackpart mb-2 fw-bold">SOFTWARE DEVELOPMENT</div>
                                            <div className="greyypart">Elevate Your Digital Presence with Custom Software Solutions.</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-12 col-md-4">
                                    <div className="border stat-card h-100 p-3 d-flex flex-column justify-content-between">
                                        <div>
                                            <div className="number square-box text-start mb-2">02</div>
                                            <div className="blackpart mb-2 fw-bold">WEBSITE SOLUTIONS</div>
                                            <div className="greyypart">Crafting Online Experiences: Elevate Your Brand with Expert Web Development.</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-12 col-md-4">
                                    <div className="border stat-card h-100 p-3 d-flex flex-column justify-content-between">
                                        <div>
                                            <div className="number square-box text-start mb-2">03</div>
                                            <div className="blackpart mb-2 fw-bold">APPLICATION DEVELOPMENT</div>
                                            <div className="greyypart">Empowering Innovation, One App at a Time: Your Vision, Our Expertise.</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-12 col-md-4">
                                    <div className="border stat-card h-100 p-3 d-flex flex-column justify-content-center text-center">
                                        <div>
                                            <div className="number square-box text-start mb-2">04</div>
                                            <div className="blackpart mb-2 fw-bold">BLOCKCHAIN TECHNOLOGY</div>
                                            <div className="greyypart">Unlocking the Power of Blockchain: Secure Solutions for a Connected Future.</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-12 col-md-4">
                                    <div className="border stat-card h-100 p-3 d-flex flex-column justify-content-center text-center">
                                        <div>
                                            <div className="number square-box text-start mb-2">05</div>
                                            <div className="blackpart mb-2 fw-bold">DATA SECURITY SOLUTIONS</div>
                                            <div className="greyypart">Your Safety Net in the Digital World: Trusted Data Security Services.</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-12 col-md-4">
                                    <div className="border stat-card h-100 p-3 d-flex flex-column justify-content-center text-center">
                                        <div>
                                            <div className="number square-box text-start mb-2">06</div>
                                            <div className="blackpart mb-2 fw-bold">CLOUD SOLUTIONS</div>
                                            <div className="greyypart">Empower Your Business with Cutting-Edge Cloud Solutions.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Section11
