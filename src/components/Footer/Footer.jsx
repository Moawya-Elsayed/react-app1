import React from 'react'

export default function Footer() {
    return (
        <div className="footer">
            <div className="top-footer text-white">
                <div className='container'>
                    <div className="row ">
                        <div className="col-lg-4 ">
                            <div className="inner text-center">
                                <h3 className='fs-2' >LOCATION</h3>
                                <p>2215 John Daniel Drive</p>
                                <p>Clark, MO 65243</p>
                            </div>
                            
                        </div>

                        <div className="col-lg-4 ">
                            <div className="inner text-center">
                                <h3 className='fs-2' >AROUND THE WEB</h3>
                                <div className="icons  d-flex justify-content-center align-items-center ">
                                    <i className="fa-brands  fa-facebook"></i>
                                    <i className="fa-brands  fa-twitter"></i>
                                    <i className="fa-brands  fa-linkedin-in"></i>
                                    <i className="fa-solid  fa-globe"></i>
                                </div>
                            </div>
                            
                        </div>  


                        <div className="col-lg-4 ">
                            <div className="inner text-center">
                                <h3 className='fs-2' >ABOUT FREELANCER</h3>
                                <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                            </div>
                            
                        </div>
                
                    </div>
                </div>    
            </div>

            <div className="bottom-footer py-3 d-flex  justify-content-center">
                <p className='text-white'>Copyright © Your Website 2021</p>
            </div>
        </div>
    )
}
