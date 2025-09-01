import React from 'react'
import "./benar.css"
import { Col, Container, Row } from 'react-bootstrap'
import baner from "../../assets/bner.png"



function Benar() {
  return (
    <>
          <section className='ban'>

                      <Container>
                            
                               <Row>
                                    <Col lg={4}>
                                        <div className=" ban-tex">
                                          <h3>Best</h3>
                                          <h1>Music Artist Website Template</h1>
                                        </div>
                                    </Col>
                                    <Col lg={8}>
                                      <Row>
                                        <div className="ban=img">
                                          <img className='b-i' src={baner} alt="" />
                                          
                                          

                                        </div>
                                      </Row>
                                    
                                    </Col>
                                </Row>   
                           
                      </Container>

          </section>
    
    </>
  )
}

export default Benar