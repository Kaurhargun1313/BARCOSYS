import React from 'react'

const Section12 = () => {
    return (
        <div className="container">
            <div className='px-3 py-4 d-flex flex-column justify-content-center align-items-center'>
                <h2 className='title2'>PRICING</h2>
                <h6 className='txt text-secondary text-center text-wrap'>
                    Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit
                </h6>
            </div>

            <div className='toggle-container text-center my-3'>
                <span className='border toggle-pill'>
                    <span className='toggle-label'>Monthly</span>
                    <i className="fa-solid fa-toggle-on mx-2"></i>
                    <span className='toggle-label2 text-secondary'>Yearly</span>
                </span>
            </div>

            <div className='txtt mt-3 text-secondary text-center text-wrap'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.
            </div>

            <div className="container-fluid py-5">
                <div className="row g-4">
                    <div className="col-12 col-md-4">
                        <div className="border stat-card h-100 p-4 d-flex flex-column justify-content-between">
                            <div>
                                <div className="tittle text-blue-custom font-weight-500 border-light">STARTER</div>
                                <h3 className="black-part text-start mb-2">Lorem Dolor Sit</h3>
                                <p className="greyy-part">Ut enim ad minim veniam quis nostrud exercitation ullamco laboris.</p>
                                <div className='text-start'>
                                    <sup className='sup'>$</sup>
                                    <div className='pricingpart'><div className='price fs-1 text-start'>12</div>
                                        <div className='month text-secondary'>/mo</div></div>
                                    <div className=''>
                                        <div><i className="fa-solid fa-circle-check text-blue-custom mt-5 mb-3 me-1"></i>Lorem ipsum dolor amet</div>
                                        <div><i className="fa-solid fa-circle-check text-blue-custom mb-3 me-1"></i>Consectetur adipiscing elit</div>
                                        <div><i className="fa-solid fa-circle-check text-blue-custom mb-3 me-1"></i>Sed do eiusmod tempor</div>
                                        <div className='text-secondary'><i className="fa-solid fa-circle-minus text-secondary mb-3 me-1"></i>Sed do eiusmod tempor</div>
                                        <div className='text-secondary'><i className="fa-solid fa-circle-minus text-secondary mb-3 me-1"></i>Sed do eiusmod tempor</div>
                                    </div>
                                </div>
                                <form className="d-flex justify-content-center align-items-center pt-1" style={{ flexWrap: "wrap" }} >
                                    <button type="button" className=" bbtn btn-primary  pt-3 pb-3 ps-4 pe-4 text-blue-custom-bg fw-bold border-light" >Explore our work</button>
                                </form>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 col-md-4">
                        <div className="border stat-card h-100 p-4 d-flex flex-column justify-content-between position-relative">

                            <div className="tittlee font-weight-500 border-light position-absolute top-0 end-0 m-3">
                                <i className="fa-solid fa-star"></i> POPULAR
                            </div>

                            <div>
                                <div className="tittle text-blue-custom font-weight-500 border-light">PRO</div>
                                <h3 className="black-part text-start mb-2">Cras Aenean Quam</h3>
                                <p className="greyy-part">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.</p>

                                <div className='text-start'>
                                    <sup className='sup'>$</sup>
                                    <div className='pricingpart'>
                                        <div className='price fs-1 text-start'>29</div>
                                        <div className='month text-secondary'>/mo</div>
                                    </div>
                                    <div>
                                        <div><i className="fa-solid fa-circle-check text-blue-custom mt-5 mb-3 me-1"></i>Excepteur sint occaecat</div>
                                        <div><i className="fa-solid fa-circle-check text-blue-custom mb-3 me-1"></i>Cupidatat non proiden</div>
                                        <div><i className="fa-solid fa-circle-check text-blue-custom mb-3 me-1"></i>Sunt in culpa qui officia</div>
                                        <div><i className="fa-solid fa-circle-check text-blue-custom mb-3 me-1"></i>Deserunt mollit anim id</div>
                                        <div><i className="fa-solid fa-circle-check text-blue-custom mb-3 me-1"></i>Est laborum commodo</div>
                                    </div>
                                    <form className="d-flex justify-content-center align-items-center pt-1" style={{ flexWrap: "wrap" }} >
                                        <button type="button" className=" bbtn btn-primary text-blue-custom-bg pt-3 pb-3 ps-4 pe-4  fw-bold border-bold" >Choose Pro</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 col-md-4">
                        <div className="border stat-card h-100 p-4 d-flex flex-column justify-content-between">
                            <div>
                                <div className="tittle text-blue-custom font-weight-500 border-light">BUSINESS</div>
                                <h3 className="black-part text-start mb-2">Porta Parturient</h3>
                                <p className="greyy-part">Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse.</p>
                                <div className='text-start'>
                                    <sup className='sup'>$</sup>
                                    <div className='pricingpart'><div className='price fs-1 text-start'>59</div>
                                        <div className='month text-secondary'>/mo</div></div>
                                    <div className=''>
                                        <div><i className="fa-solid fa-circle-check text-blue-custom mt-5 mb-3 me-1"></i>Quam nihil molestiae</div>
                                        <div><i className="fa-solid fa-circle-check text-blue-custom mb-3 me-1"></i>Consequatur vel illum</div>
                                        <div><i className="fa-solid fa-circle-check text-blue-custom mb-3 me-1"></i>Qui dolorem eum fugiat</div>
                                        <div className='text-secondary'><i className="fa-solid fa-circle-minus text-secondary mb-3 me-1"></i>Quis nostrum exercitationem</div>
                                        <div className='text-secondary'><i className="fa-solid fa-circle-minus text-secondary mb-3 me-1"></i>Ullam corporis suscipit</div>
                                    </div>
                                    <form className="d-flex justify-content-center align-items-center pt-1" style={{ flexWrap: "wrap" }} >
                                        <button type="button" className=" bbtn btn-primary  pt-3 pb-3 ps-4 pe-4 text-blue-custom-bg fw-bold border-light" >Start Business</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Section12
