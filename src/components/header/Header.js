import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import img31 from '../../assets/BARCOSYS.png'

const Header = () => {
  return (
    <div style={{ fontFamily: "'Ubuntu', sans-serif" }}>
      <Navbar expand="xl" className="bg-body-tertiary " fixed="top" >
        <Container>
          <Navbar.Brand href="#" className=''>
            <img src={img31} alt=".." className="img-fluid rounded" style={{ maxHeight: '400px' }} />
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="mx-auto my-3 my-lg-0 d-flex navbar-padding-custom"
              style={{ maxHeight: '90%' }}
              navbarScroll
            >
              <Nav.Link href="#action1">Home</Nav.Link>
              <Nav.Link href="#action2">About</Nav.Link>
              <Nav.Link href="#action1">Features</Nav.Link>
              <Nav.Link href="#action2">Services</Nav.Link>
              <Nav.Link href="#action1">Pricing</Nav.Link>

              <Nav.Link href="#">Link</Nav.Link>
            </Nav>

          </Navbar.Collapse>
        </Container>
      </Navbar>

    </div>


  )
}

export default Header
