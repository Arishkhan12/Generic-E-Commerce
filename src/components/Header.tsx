import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter, FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

const Header: React.FC = () => {
  const { getCartItemsCount } = useCart();
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };
  
  return (
    <Navbar expand="lg" className="bg-transparent position-absolute w-100" style={{ zIndex: 10, padding: '30px 0' }}>
      <Container fluid className="px-4">
        {/* Logo */}
        <Navbar.Brand href="#" className="d-flex align-items-center text-white me-0">
          <img 
            src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/header-logo.svg"
            alt="Urban Jungle Co."
            style={{ height: '45px', width: 'auto' }}
            className="me-4"
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" className="border-0">
          <span className="navbar-toggler-icon" style={{ 
            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba%28255, 255, 255, 1%29' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e")` 
          }}>
          </span>
        </Navbar.Toggle>

        <Navbar.Collapse id="navbar-nav">
          {/* Desktop: Navigation Links and Social Icons - Right Side */}
          <div className="d-none d-lg-flex align-items-center ms-auto">
            {/* Navigation Links */}
            <Nav className="d-flex flex-row me-3">
              <Nav.Link 
                href="#" 
                className="text-white mx-2 fw-medium" 
                style={{ fontSize: '16px', padding: '8px 16px', cursor: 'pointer' }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('home');
                }}
              >
                Home
              </Nav.Link>
              <Nav.Link 
                href="#" 
                className="text-white mx-2 fw-medium" 
                style={{ fontSize: '16px', padding: '8px 16px', cursor: 'pointer' }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('shop');
                }}
              >
                Shop
              </Nav.Link>
              <Nav.Link 
                href="#" 
                className="text-white mx-2 fw-medium" 
                style={{ fontSize: '16px', padding: '8px 16px', cursor: 'pointer' }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('about');
                }}
              >
                About
              </Nav.Link>
              <Nav.Link 
                href="#" 
                className="text-white mx-2 fw-medium" 
                style={{ fontSize: '16px', padding: '8px 16px', cursor: 'pointer' }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
              >
                Contact
              </Nav.Link>
            </Nav>

            {/* Social Icons */}
            <div className="d-flex me-3">
              <a href="#" className="text-dark me-2 d-flex align-items-center justify-content-center" style={{ width: '28px', height: '28px', backgroundColor: 'white', borderRadius: '50%' }}>
                <FaFacebookF size={14} />
              </a>
              <a href="#" className="text-dark me-2 d-flex align-items-center justify-content-center" style={{ width: '28px', height: '28px', backgroundColor: 'white', borderRadius: '50%' }}>
                <FaInstagram size={14} />
              </a>
              <a href="#" className="text-dark me-2 d-flex align-items-center justify-content-center" style={{ width: '28px', height: '28px', backgroundColor: 'white', borderRadius: '50%' }}>
                <FaYoutube size={14} />
              </a>
              <a href="#" className="text-dark me-2 d-flex align-items-center justify-content-center" style={{ width: '28px', height: '28px', backgroundColor: 'white', borderRadius: '50%' }}>
                <FaTwitter size={14} />
              </a>
            </div>
            
            {/* Shopping Cart */}
            <div className="position-relative">
              <FaShoppingCart className="text-white" size={20} />
              <span 
                className="position-absolute bg-white text-dark rounded-circle d-flex align-items-center justify-content-center fw-bold"
                style={{ 
                  fontSize: '11px', 
                  width: '20px', 
                  height: '20px',
                  top: '-10px',
                  right: '-10px'
                }}
              >
                {getCartItemsCount()}
              </span>
            </div>
          </div>

          {/* Mobile: Navigation Links - Vertical Stack with White Background */}
          <div className="d-lg-none bg-white rounded mt-3" style={{ padding: '20px 0' }}>
            <Nav className="w-100 text-center">
              <Nav.Link 
                href="#" 
                className="text-dark fw-medium" 
                style={{ fontSize: '16px', padding: '12px 0', cursor: 'pointer' }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('home');
                }}
              >
                Home
              </Nav.Link>
              <Nav.Link 
                href="#" 
                className="text-dark fw-medium" 
                style={{ fontSize: '16px', padding: '12px 0', cursor: 'pointer' }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('shop');
                }}
              >
                Shop
              </Nav.Link>
              <Nav.Link 
                href="#" 
                className="text-dark fw-medium" 
                style={{ fontSize: '16px', padding: '12px 0', cursor: 'pointer' }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('about');
                }}
              >
                About
              </Nav.Link>
              <Nav.Link 
                href="#" 
                className="text-dark fw-medium" 
                style={{ fontSize: '16px', padding: '12px 0', cursor: 'pointer' }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
              >
                Contact
              </Nav.Link>
            </Nav>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
