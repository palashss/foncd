import React from 'react'
import "./fetces.css"

import { Container } from 'react-bootstrap'
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import im from "../../assets/ca1.png"
import im1 from "../../assets/ca2.png"


function Fetces() {
   const settings = {
    
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear"
  };
  return (
    <>
    
        <section className='fet'>
          <Container>
                
                    <Slider {...settings}>
                      
                      <img src={im} alt="" />
                      <img src={im1} alt="" />
                      <img src={im} alt="" />
                      <img src={im1} alt="" />
                    </Slider> 
               
          </Container>
        </section>
    
    </>
  )
}

export default Fetces