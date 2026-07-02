import React from 'react'
import imgg from '../../assets/features-4.webp'

const Section6 = () => {
    return (
        <div className='container'>
            <div className=" pt-5 pb-5">
                <div className=''>
                    <div className="row d-flex flex-column flex-md-row justify-content-center align-items-stretch ">
                        <div className="col d-flex col-12 col-md" data-aos="fade-up" ><img className="img-fluid rounded-3 p-0" src={imgg} alt=".." style={{ maxHeight: 400, minWidth: 10 }} /></div>

                        <div className="col d-flex col-12 col-md" data-aos="fade-up">
                            <div className="d-flex flex-column justify-content-center align-items-left pt-5">
                                <div className="iconss ">
                                    <i className="fa-solid fa-quote-left"></i>
                                </div>
                                <p className="cur font-weight-bold fs-lg-1" style={{ textAlign: "justify" }}>Curabitur arcu erat accumsan id imperdiet et porttitor at sem. Vivamus magna justo lacinia eget consectetur sed convallis at tellus. Curabitur aliquet quam id dui posuere blandit.</p>
                                <h4 className="ja font-weight-bold" >Jennifer Austin</h4>
                                <h5 className='span'>Product Director at TechCorp</h5>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Section6
