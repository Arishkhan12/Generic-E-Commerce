import React from 'react';
import { Container, Row, Col,} from 'react-bootstrap';


const Stats: React.FC = () => {
  return (
    <section id="about" className="py-5 position-relative" style={{ backgroundColor: '#E8F5E8', padding: '120px 0' }}>
      <Container>
        <Row className="align-items-center">
          {/* Left Side - Plants Image */}
          <Col lg={6} className="mb-5 mb-lg-0">
            <div className="position-relative">
              <img
                src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/stats-count.jpg"
                alt="Plants Collection"
                className="w-100 rounded"
                style={{ 
                  height: '600px', 
                  objectFit: 'cover',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}
              />
            </div>
          </Col>

          {/* Right Side - Content and Stats */}
          <Col lg={6}>
            <div className="ps-lg-5">
              {/* Main Title */}
              <h2 
                className="display-5 fw-bold text-dark mb-4"
                style={{ lineHeight: '1.2' }}
              >
                Your Premier Destination for All Green.
              </h2>
              
              {/* Description */}
              <p 
                className="lead text-dark mb-5"
                style={{ 
                  fontSize: '18px',
                  lineHeight: '1.6'
                }}
              >
                At Urban Jungle Co., we believe in the transformative power of plants. Whether you're a seasoned gardener or just starting your green journey, our curated selection of plants will inspire and enrich your living space.
              </p>

              {/* Statistics */}
              <Row className="g-4">
                <Col md={6}>
                  <div className="text-center text-md-start">
                    <div 
                      className="fw-bold text-dark mb-2"
                      style={{ 
                        fontSize: '48px',
                        lineHeight: '1',
                        fontWeight: '700'
                      }}
                    >
                      98%
                    </div>
                    <div 
                      className="text-dark"
                      style={{ 
                        fontSize: '16px',
                        fontWeight: '500'
                      }}
                    >
                      Customer Satisfaction
                    </div>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="text-center text-md-start">
                    <div 
                      className="fw-bold text-dark mb-2"
                      style={{ 
                        fontSize: '48px',
                        lineHeight: '1',
                        fontWeight: '700'
                      }}
                    >
                      103K
                    </div>
                    <div 
                      className="text-dark"
                      style={{ 
                        fontSize: '16px',
                        fontWeight: '500'
                      }}
                    >
                      Plants Sold
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Stats;
