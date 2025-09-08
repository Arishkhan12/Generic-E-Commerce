import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaChevronUp } from 'react-icons/fa';
import CustomizeButton from './CustomizeButton';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
    <div 
      style={{
        minHeight: '100vh',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1712847772982-ef709d1a542c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3JlZW4lMjB0cmVlcyUyMG9yJTIwZ3JlZW4lMjBsZWF2ZXN8ZW58MHx8MHx8fDA%3D')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >

      {/* Main Content */}
      <div 
        style={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          color: 'white'
        }}
      >
        <h1 
          style={{
            fontSize: '48px',
            fontWeight: '300',
            letterSpacing: '3px',
            marginBottom: '20px',
            fontFamily: 'Arial, sans-serif'
          }}
        >
          CONTACT US
        </h1>
        <h2 
          style={{
            fontSize: '72px',
            fontWeight: '400',
            letterSpacing: '2px',
            fontFamily: 'Arial, sans-serif'
          }}
        >
          Let's Connect
        </h2>
      </div>
      
      {/* Customize Button */}
      <CustomizeButton />
    </div>

    {/* Contact Form Section */}
    <div style={{ backgroundColor: 'white', padding: '80px 0' }}>
      <Container>
        <Row className="align-items-start">
          {/* Left Column - Contact Information */}
          <Col lg={6} className="mb-5 mb-lg-0">
            <h2 style={{ 
              fontSize: '36px', 
              fontWeight: '600', 
              color: '#333', 
              marginBottom: '40px',
              fontFamily: 'Arial, sans-serif'
            }}>
              Send us Message
            </h2>
            
            <div className="d-flex flex-column gap-4">
              {/* Phone */}
              <div className="d-flex align-items-start">
                <div 
                  className="d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: '50px',
                    height: '50px',
                    backgroundColor: '#E8F5E8',
                    borderRadius: '50%',
                    flexShrink: 0
                  }}
                >
                  <FaPhone size={20} color="#333" />
                </div>
                <div>
                  <h6 style={{ color: '#333', fontWeight: '600', marginBottom: '5px' }}>Phone</h6>
                  <p style={{ color: '#666', margin: 0 }}>555-1234-678</p>
                </div>
              </div>

              {/* Email */}
              <div className="d-flex align-items-start">
                <div 
                  className="d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: '50px',
                    height: '50px',
                    backgroundColor: '#E8F5E8',
                    borderRadius: '50%',
                    flexShrink: 0
                  }}
                >
                  <FaEnvelope size={20} color="#333" />
                </div>
                <div>
                  <h6 style={{ color: '#333', fontWeight: '600', marginBottom: '5px' }}>Email</h6>
                  <p style={{ color: '#666', margin: 0 }}>mail@example.com</p>
                </div>
              </div>

              {/* Address */}
              <div className="d-flex align-items-start">
                <div 
                  className="d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: '50px',
                    height: '50px',
                    backgroundColor: '#E8F5E8',
                    borderRadius: '50%',
                    flexShrink: 0
                  }}
                >
                  <FaMapMarkerAlt size={20} color="#333" />
                </div>
                <div>
                  <h6 style={{ color: '#333', fontWeight: '600', marginBottom: '5px' }}>Address</h6>
                  <p style={{ color: '#666', margin: 0 }}>2972 Westheimer Rd. Santa Ana, Illinois 85486</p>
                </div>
              </div>
            </div>
          </Col>

          {/* Right Column - Contact Form */}
          <Col lg={6}>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label style={{ color: '#333', fontWeight: '500' }}>Name *</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  style={{
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    fontSize: '16px'
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label style={{ color: '#333', fontWeight: '500' }}>Email *</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  style={{
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    fontSize: '16px'
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label style={{ color: '#333', fontWeight: '500' }}>Phone *</Form.Label>
                <Form.Control
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  style={{
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    fontSize: '16px'
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label style={{ color: '#333', fontWeight: '500' }}>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  style={{
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    fontSize: '16px',
                    resize: 'vertical'
                  }}
                />
              </Form.Group>

              <Button
                type="submit"
                className="customize-primary"
                style={{
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 30px',
                  fontSize: '16px',
                  fontWeight: '500'
                }}
              >
                Submit
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>

      {/* Scroll to Top Button */}
      <Button
        onClick={scrollToTop}
        className="customize-primary"
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '50px',
          height: '50px',
          borderRadius: '8px',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}
      >
        <FaChevronUp color="white" size={20} />
      </Button>
    </div>
    </>
  );
};

export default Contact;
