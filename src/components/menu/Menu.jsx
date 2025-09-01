import React from 'react'
import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap'
import logo from "../../assets/logo1.png"
import "./menu.css"

function Menu() {
  return (
    <div>
      <Navbar expand="lg" className="Menu_bg">
        <Container>
          <Navbar.Brand href="#home">
            <img className='em' src={logo} alt="" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav ">
            <Nav className="ms-auto nv">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#About us">About us</Nav.Link>
              <Nav.Link href="#All singer">All singer</Nav.Link>
              <NavDropdown title="Song" id="basic-nav-singer">
                <NavDropdown.Item href="#action/3.1"> Bangla</NavDropdown.Item>
                <NavDropdown.Item href="#action/3.2">
                 Hindi
                </NavDropdown.Item>
                <NavDropdown.Item href="#action/3.3"> English</NavDropdown.Item>
                <NavDropdown.Divider />
              </NavDropdown>
                 <Nav.Link href="Sing up">Sing up</Nav.Link>
            </Nav>

            <div className='but'>
              <a href="#">Log in</a>
            </div>

          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  )
}

export default Menu