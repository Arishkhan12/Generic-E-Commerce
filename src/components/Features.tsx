import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaCreditCard, FaTruck, FaBox, FaHeart } from 'react-icons/fa';

const Features: React.FC = () => {
  const features = [
    {
      icon: FaCreditCard,
      title: "Secure Payment",
      description: "Elementum feugiat diam"
    },
    {
      icon: FaTruck,
      title: "Free Shipping",
      description: "For $50 order"
    },
    {
      icon: FaBox,
      title: "Delivered with Care",
      description: "Lacinia pellentesque leo"
    },
    {
      icon: FaHeart,
      title: "Excellent Service",
      description: "Blandit gravida viverra"
    }
  ];

  return (
    <section className="py-5 bg-white">
      <Container>
        <Row className="g-4">
          {features.map((feature, index) => (
            <Col key={index} md={6} lg={3} className="text-center">
              <div className="d-flex flex-column align-items-center">
                {/* Icon with circular background */}
                <div 
                  className="d-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    backgroundColor: '#E8F5E8',
                    color: '#2E7D32'
                  }}
                >
                  <feature.icon size={48} />
                </div>
                
                {/* Title */}
                <h4 className="fw-bold text-dark mb-3" style={{ fontSize: '20px' }}>
                  {feature.title}
                </h4>
                
                {/* Description */}
                <p className="text-muted mb-0" style={{ fontSize: '16px' }}>
                  {feature.description}
                </p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Features;