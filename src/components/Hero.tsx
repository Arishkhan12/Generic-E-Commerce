import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import CustomizeButton from './CustomizeButton';

const Hero: React.FC = () => {
  return (
    <section 
      id="home"
      className="position-relative d-flex align-items-center justify-content-center text-white"
      style={{
        minHeight: '100vh',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={8}>
            <h1 
              className="display-4 fw-bold mb-4"
              style={{ 
                fontSize: '3.5rem',
                lineHeight: '1.2',
                textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)'
              }}
            >
              Welcome to Urban Jungle Co.
            </h1>
            <p 
              className="lead mb-5"
              style={{ 
                fontSize: '1.25rem',
                textShadow: '1px 1px 2px rgba(0, 0, 0, 0.5)'
              }}
            >
              Discover the perfect plants for your home and garden. 
              From succulents to tropical beauties, we have everything you need to create your own green oasis.
            </p>
            <Button 
              variant="success" 
              size="lg" 
              className="px-5 py-3 customize-primary"
              style={{ 
                fontSize: '1.1rem',
                fontWeight: '600',
                borderRadius: '50px',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
              }}
            >
              Shop Now
            </Button>
          </Col>
        </Row>
      </Container>
      
      {/* Customize Button */}
      <CustomizeButton />
    </section>
  );
};

export default Hero;