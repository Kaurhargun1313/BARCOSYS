import React from 'react'
import img7 from '../../assets/misc-7-Photoroom.png'
import img8 from '../../assets/client-1.png'
import img9 from '../../assets/client-2.png'
import img10 from '../../assets/client-3.png'
import img11 from '../../assets/client-4.png'
import img12 from '../../assets/client-5.webp'

const Section8 = () => {
    return (
        <div className='container'>
            <div className='section8  mt-4 pt-5 d-flex flex-column justify-content-center align-items-center'>
                <h2 className='title2'>TECHNOLOGIES</h2>
                <p className='txt text-muted'>We provide</p>

            </div>
            <div className="container-fluid Bg2 " style={{ paddingTop: '60px', paddingBottom: '60px' }}>
                <div className="container ">
                    <div className='' >
                        <div className="row " style={{ paddingTop: '10px', paddingBottom: '10px' }}>
                            <div className="col">
                                <img className="img-fluid" src={img7} alt=".." style={{ Height: 69, maxWidth: 100 }} />
                            </div>
                            <div className="col">
                                <img className="img-fluid" src={img8} alt=".." style={{ Height: 69, maxWidth: 100 }} />
                            </div>
                            <div className="col">
                                <img className="img-fluid" src={img9} alt=".." style={{ Height: 69, maxWidth: 100 }} />
                            </div>
                            <div className="col">
                                <img className="img-fluid" src={img10} alt=".." style={{ Height: 69, maxWidth: 100 }} />
                            </div>
                            <div className="col">
                                <img className="img-fluid" src={img11} alt=".." style={{ Height: 69, maxWidth: 100 }} />
                            </div>
                            <div className="col">
                                <img className="img-fluid" src={img12} alt=".." style={{ Height: 69, maxWidth: 100 }} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Section8
