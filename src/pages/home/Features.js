import React, { useState } from 'react'
import img50 from '../../assets/features-4 (1).webp'
import img51 from '../../assets/features-6.webp'
import img52 from '../../assets/features-2 (1).webp'
import img53 from '../../assets/features-1 (1).webp'

const Features = () => {
    const [content1, setContent1] = useState(true)
    const [content2, setContent2] = useState(false)
    const [content3, setContent3] = useState(false)
    const [content4, setContent4] = useState(false)
    const [active, setActive] = useState(false)



    const showContent2 = () => {
        setContent1(false)
        setContent2(true)
        setContent3(false)
        setContent4(false)
        setActive(content1)
    }

    const showContent1 = () => {
        setContent1(true)
        setContent2(false)
        setContent3(false)
        setContent4(false)
        setActive(content2)
    }

    const showContent3 = () => {
        setContent1(false)
        setContent2(false)
        setContent3(true)
        setContent4(false)
        setActive(content3)
    }

    const showContent4 = () => {
        setContent1(false)
        setContent2(false)
        setContent3(false)
        setContent4(true)
        setActive(content4)
    }

    return (
        <div className="container" style={{ fontFamily: "'Ubuntu', sans-serif" }} data-aos="fade-up">
            <div className='px-3 py-4 d-flex flex-column justify-content-center align-items-center'>
                <h2 className='title2'>FEATURES</h2>
                <p className='txt'>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>

            </div>

            <div className='container' >


                <div className='row'>
                    <div className='row'>
                        <div className='col-md-6 col-lg-3  d-flex justify-content-center mb-3'>
                            <div
                                className={`boxx p-3 ${content1 == true ? 'active' : 'inactive'}  d-flex align-items-center`}
                                onClick={showContent1}
                                style={{ width: '100%', cursor: 'pointer' }}
                            >
                                <div className="icon-container me-3 d-flex align-items-center justify-content-center">
                                    <i className="fa-solid fa-rocket tab-icon"></i>
                                </div>

                                <div className="text-content text-start">
                                    <div className='fw-bold'>Innovation</div>
                                    <div className='fw-light'>Cutting-edge solutions</div>
                                </div>
                            </div>
                        </div>


                        <div className='col-md-6 col-lg-3  d-flex justify-content-center mb-3'>
                            <div
                                className={`boxx p-3 ${content2 == true ? 'active' : 'inactive'}  d-flex align-items-center`}
                                onClick={showContent2}
                                style={{ width: '100%', cursor: 'pointer' }}
                            >
                                <div className="icon-container me-3 d-flex align-items-center justify-content-center">
                                    <i className="fa-solid fa-shield-halved"></i>
                                </div>

                                <div className="text-content text-start">
                                    <div className='fw-bold'>Security</div>
                                    <div className='fw-light'>Advanced protection</div>
                                </div>
                            </div>
                        </div>


                        <div className=' col-lg-3 col-md-6 d-flex justify-content-center mb-3'>
                            <div
                                className={`boxx p-3 ${content3 == true ? 'active' : 'inactive'}  d-flex align-items-center`}
                                onClick={showContent3}
                                style={{ width: '100%', cursor: 'pointer' }}
                            >
                                <div className="icon-container me-3 d-flex align-items-center justify-content-center">
                                    <i className="fa-solid fa-bolt"></i>
                                </div>

                                <div className="text-content text-start">
                                    <div className='fw-bold'>Performance</div>
                                    <div className='fw-light'>Lightning fast speed</div>
                                </div>
                            </div>
                        </div>

                        <div className=' col-lg-3  col-md-6 d-flex justify-content-center mb-3'>
                            <div
                                className={`boxx p-3 ${content4 == true ? 'active' : 'inactive'}  d-flex align-items-center`}
                                onClick={showContent4}
                                style={{ width: '100%', cursor: 'pointer' }}
                            >
                                <div className="icon-container me-3 d-flex align-items-center justify-content-center">
                                    <i className="fa-solid fa-heart-pulse"></i>
                                </div>

                                <div className="text-content text-start">
                                    <div className='fw-bold'>Support</div>
                                    <div className='fw-light'>24/7 assistance</div>
                                </div>
                            </div>
                        </div>
                    </div>


                    {content1 && (
                        <div className="row align-items-center my-5">

                            <div className="col-lg-6 col-md-12">
                                <div className="icon-container me-3 d-flex align-items-center justify-content-start">
                                    <i className="fa-solid fa-rocket tab-icon text-blue-custom-bg text-light icon-badge mt-5"></i>
                                </div>

                                <h1 className="fs-1 mb-3">Innovation Excellence</h1>
                                <p className="text-muted my-custom-margin-bottom">
                                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab illo inventore veritatis.
                                </p>

                                <div className="row">
                                    <p className="col">
                                        <i className="tick fa-solid fa-circle-check text-blue-custom"></i> Excepteur sint occaecat cupidatat non proident
                                    </p>
                                    <p className="col">
                                        <i className="tick fa-solid fa-circle-check"></i> Sunt in culpa qui officia deserunt mollit anim
                                    </p>
                                    <div className="w-100"></div>
                                    <p className="col">
                                        <i className="tick fa-solid fa-circle-check"></i> At vero eos et accusamus et iusto odio
                                    </p>
                                    <p className="col">
                                        <i className="tick fa-solid fa-circle-check"></i> Et harum quidem rerum facilis est et expedita
                                    </p>
                                </div>

                                <div className="d-flex flex-wrap gap-4 mt-5">
                                    <div className="text-start">
                                        <h3 className="fs-4 mb-1 fw-bold text-blue-custom">99%</h3>
                                        <small className="text-muted text-sm">UPTIME</small>
                                    </div>
                                    <div className="text-start">
                                        <h3 className="fs-4 mb-1 fw-bold text-blue-custom">50K+</h3>
                                        <small className="text-muted text-sm">USERS</small>
                                    </div>
                                    <div className="text-start">
                                        <h3 className="fs-4 mb-1 fw-bold text-blue-custom">24/7</h3>
                                        <small className="text-muted text-sm">SUPPORT</small>
                                    </div>
                                </div>

                                <a href="#" className="learnmore btn btn-primary mt-5">
                                    Learn More <i className="bi bi-arrow-right text-light"></i>
                                </a>
                            </div>

                            <div className="col-lg-6 col-md-12 d-flex justify-content-center align-items-center mt-5 mt-lg-0">
                                <img className="img-fluid rounded w-100" src={img50} alt="Innovation Excellence" />
                            </div>
                        </div>
                    )}


                    {content2 && (
                        <div className="row align-items-center my-5">

                            <div className="col-lg-6 col-md-12">
                                <div className="icon-container me-3 d-flex align-items-center justify-content-start">
                                    <i className="fa-solid fa-shield-halved tab-icon text-blue-custom-bg text-light icon-badge mt-5"></i>
                                </div>

                                <h1 className="fs-1 mb-3">Advanced Security</h1>
                                <p className="text-muted my-custom-margin-bottom">
                                    Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci velit sed quia non numquam eius modi tempora incidunt ut labore.
                                </p>


                                <div className="row">
                                    <p className="col">
                                        <i className="tick fa-solid fa-circle-check text-blue-custom"></i> Temporibus autem quibusdam et aut officiis
                                    </p>
                                    <p className="col">
                                        <i className="tick fa-solid fa-circle-check"></i> Sunt in culpa qui officia deserunt mollit anim
                                    </p>
                                    <div className="w-100"></div>
                                    <p className="col">
                                        <i className="tick fa-solid fa-circle-check"></i> Itaque earum rerum hic tenetur a sapiente
                                    </p>
                                    <p className="col">
                                        <i className="tick fa-solid fa-circle-check"></i> Quis autem vel eum iure reprehenderit qui
                                    </p>
                                </div>

                                <div className="d-flex flex-wrap gap-4 mt-5">
                                    <div className="text-start">
                                        <h3 className="fs-4 mb-1 fw-bold text-blue-custom">256-bit</h3>
                                        <small className="text-muted text-sm">ENCRYPTION</small>
                                    </div>
                                    <div className="text-start">
                                        <h3 className="fs-4 mb-1 fw-bold text-blue-custom">ISO</h3>
                                        <small className="text-muted text-sm">CERTIFIED</small>
                                    </div>
                                    <div className="text-start">
                                        <h3 className="fs-4 mb-1 fw-bold text-blue-custom">GDPR</h3>
                                        <small className="text-muted text-sm">COMPLIANT</small>
                                    </div>
                                </div>


                                <a href="#" className="learnmore btn btn-primary mt-5">
                                    Learn More <i className="bi bi-arrow-right text-light"></i>
                                </a>
                            </div>


                            <div className="col-lg-6 col-md-12 d-flex justify-content-center align-items-center mt-5 mt-lg-0">
                                <img className="img-fluid rounded w-100" src={img52} alt="Advanced Security" />
                            </div>
                        </div>
                    )}


                    {content3 && (
                        <div className="container my-5">
                            <div className="row align-items-center">

                                <div className="col-lg-6 col-md-12">
                                    <div className="icon-container me-3 d-flex align-items-center justify-content-start">
                                        <i className="fa-solid fa-bolt tab-icon text-blue-custom-bg text-light icon-badge mt-5"></i>
                                    </div>

                                    <h1 className="fs-1 mb-3">Lightning Performance</h1>
                                    <p className="text-muted my-custom-margin-bottom">
                                        Ut enim ad minima veniam quis nostrum exercitationem ullam corporis suscipit
                                        laboriosam nisi ut aliquid ex ea commodi consequatur quis autem vel.
                                    </p>

                                    <div className="row">
                                        <p className="col">
                                            <i className="tick fa-solid fa-circle-check text-blue-custom"></i> Excepteur sint occaecat cupidatat non proident
                                        </p>
                                        <p className="col">
                                            <i className="tick fa-solid fa-circle-check"></i> Sunt in culpa qui officia deserunt mollit anim
                                        </p>
                                        <div className="w-100"></div>
                                        <p className="col">
                                            <i className="tick fa-solid fa-circle-check"></i> At vero eos et accusamus et iusto odio
                                        </p>
                                        <p className="col">
                                            <i className="tick fa-solid fa-circle-check"></i> Et harum quidem rerum facilis est et expedita
                                        </p>
                                    </div>

                                    <div className="d-flex flex-wrap gap-4 mt-5">
                                        <div className="text-start">
                                            <h3 className="fs-4 mb-1 fw-bold text-blue-custom">0.5s</h3>
                                            <small className="text-muted text-sm">LOAD TIME</small>
                                        </div>
                                        <div className="text-start">
                                            <h3 className="fs-4 mb-1 fw-bold text-blue-custom">100%</h3>
                                            <small className="text-muted text-sm">OPTIMISED</small>
                                        </div>
                                        <div className="text-start">
                                            <h3 className="fs-4 mb-1 fw-bold text-blue-custom">CDN</h3>
                                            <small className="text-muted text-sm">GLOBAL</small>
                                        </div>
                                    </div>

                                    <a href="#" className="learnmore btn-primary mt-5">
                                        Learn More <i className="bi bi-arrow-right text-light"></i>
                                    </a>
                                </div>

                                <div className="col-lg-6 col-md-12 text-center mt-5 mt-lg-0">
                                    <img className="img-fluid rounded w-100" src={img51} alt="Lightning Performance" />
                                </div>

                            </div>
                        </div>
                    )}


                    {content4 && (
                        <div className="row align-items-center my-5">

                            <div className="col-lg-6 col-md-12">
                                <div className="icon-container me-3 d-flex align-items-center justify-content-start">
                                    <i className="fa-solid fa-heart-pulse tab-icon text-blue-custom-bg text-light icon-badge mt-5"></i>
                                </div>
                                <h1 className="fs-1 mb-3">Premium Support</h1>
                                <p className="text-muted my-custom-margin-bottom">
                                    Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
                                </p>


                                <div className="row">
                                    <p className="col">
                                        <i className="tick fa-solid fa-circle-check text-blue-custom"></i> Excepteur sint occaecat cupidatat non proident
                                    </p>
                                    <p className="col">
                                        <i className="tick fa-solid fa-circle-check"></i> Sunt in culpa qui officia deserunt mollit anim
                                    </p>
                                    <div className="w-100"></div>
                                    <p className="col">
                                        <i className="tick fa-solid fa-circle-check"></i> At vero eos et accusamus et iusto odio
                                    </p>
                                    <p className="col">
                                        <i className="tick fa-solid fa-circle-check"></i> Et harum quidem rerum facilis est et expedita
                                    </p>
                                </div>

                                <div className="d-flex flex-wrap gap-4 mt-5">
                                    <div className="text-start">
                                        <h3 className="fs-4 mb-1 fw-bold text-blue-custom">24/7</h3>
                                        <small className="text-muted text-sm">AVAILABLE</small>
                                    </div>
                                    <div className="text-start">
                                        <h3 className="fs-4 mb-1 fw-bold text-blue-custom">2min</h3>
                                        <small className="text-muted text-sm">RESPONSE</small>
                                    </div>
                                    <div className="text-start">
                                        <h3 className="fs-4 mb-1 fw-bold text-blue-custom">Expert</h3>
                                        <small className="text-muted text-sm">TEAM</small>
                                    </div>
                                </div>

                                <a href="#" className="learnmore btn btn-primary mt-5">
                                    Learn More <i className="bi bi-arrow-right text-light"></i>
                                </a>
                            </div>

                            <div className="col-lg-6 col-md-12 d-flex justify-content-center align-items-center mt-5 mt-lg-0">
                                <img className="img-fluid rounded w-100" src={img53} alt="Premium Support" />
                            </div>
                        </div>
                    )}



                </div>
            </div>
        </div>
    )
}

export default Features
