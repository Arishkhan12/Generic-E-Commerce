import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter, FaChevronUp } from 'react-icons/fa';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    <footer 
      id="contact"
      className="py-4"
      style={{ 
        backgroundColor: '#e8e69a',
        minHeight: '120px'
      }}
    >
      <Container>
        {/* Main Footer Content */}
        <Row className="align-items-center mb-3">
          {/* Logo and Company Name */}
          <Col md={3}>
            <div className="d-flex align-items-center">
              <img 
                src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/header-logo.svg"
                alt="Urban Jungle Co."
                style={{ 
                  height: '40px', 
                  width: 'auto', 
                  marginRight: '12px',
                  filter: 'brightness(0)'
                }}
                className="me-4"
              />              
            </div>
          </Col>

          {/* Navigation Links */}
          <Col md={6} className="text-center">
            <nav className="d-flex justify-content-center">
              <a 
                href="#" 
                className="text-decoration-none me-4 fw-semibold"
                style={{ 
                  color: '#2E7D32',
                  fontSize: '16px',
                  cursor: 'pointer'
                }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('home');
                }}
              >
                Home
              </a>
              <a 
                href="#" 
                className="text-decoration-none me-4 fw-semibold"
                style={{ 
                  color: '#333',
                  fontSize: '16px',
                  cursor: 'pointer'
                }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('shop');
                }}
              >
                Shop
              </a>
              <a 
                href="#" 
                className="text-decoration-none me-4 fw-semibold"
                style={{ 
                  color: '#333',
                  fontSize: '16px',
                  cursor: 'pointer'
                }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('about');
                }}
              >
                About
              </a>
              <a 
                href="#" 
                className="text-decoration-none fw-semibold"
                style={{ 
                  color: '#333',
                  fontSize: '16px',
                  cursor: 'pointer'
                }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
              >
                Contact
              </a>
            </nav>
          </Col>

          {/* Social Media Icons */}
          <Col md={3} className="text-end">
            <div className="d-flex justify-content-end">
              <a 
                href="#" 
                className="text-decoration-none me-3"
                style={{ color: '#333' }}
              >
                <FaFacebookF size={20} />
              </a>
              <a 
                href="#" 
                className="text-decoration-none me-3"
                style={{ color: '#333' }}
              >
                <FaInstagram size={20} />
              </a>
              <a 
                href="#" 
                className="text-decoration-none me-3"
                style={{ color: '#333' }}
              >
                <FaYoutube size={20} />
              </a>
              <a 
                href="#" 
                className="text-decoration-none"
                style={{ color: '#333' }}
              >
                <FaTwitter size={20} />
              </a>
            </div>
          </Col>
        </Row>

        {/* Divider Line */}
        <hr 
          className="my-3" 
          style={{ 
            borderColor: '#D0D0D0',
            borderWidth: '1px'
          }} 
        />

        {/* Bottom Section */}
        <Row className="align-items-center position-relative">
          <Col className="text-center">
            <p 
              className="mb-0 text-muted"
              style={{ fontSize: '14px' }}
            >
              Copyright © 2025 Generic eCommerce
            </p>
          </Col>
          <div 
            className="position-absolute"
            style={{ 
              left: '1200px',
              top: '50%',
              transform: 'translateY(-50%)'
            }}
          >
            <button
              onClick={scrollToTop}
              className="border-0 d-flex align-items-center justify-content-center"
              style={{
                width: '40px',
                height: '40px',
                backgroundColor: '#4CAF50',
                borderRadius: '0 8px 0 0',
                color: 'white',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#45a049';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#4CAF50';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <FaChevronUp size={16} />
            </button>
          </div>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
