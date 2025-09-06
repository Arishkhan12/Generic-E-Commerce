import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaQuoteLeft } from 'react-icons/fa';

interface Testimonial {
  id: number;
  text: string;
  author: string;
  avatar: string;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      text: "I am absolutely thrilled with the service I received from their company! They were attentive, responsive, and genuinely cared about meeting my needs. I highly recommend them.",
      author: "Your Client",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 2,
      text: "I am absolutely thrilled with the service I received from their company! They were attentive, responsive, and genuinely cared about meeting my needs. I highly recommend them.",
      author: "Your Client", 
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 3,
      text: "Their team exceeded our expectations. Their creative approach and attention to detail brought our vision to life. Highly recommended!",
      author: "Your Client",
      avatar: "https://plus.unsplash.com/premium_photo-1658527049634-15142565537a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YXZhdGFyfGVufDB8fDB8fHww"
    }
  ];

  return (
    <section className="py-5" style={{ backgroundColor: 'aqua' }}>
      <Container>
        {/* Section Header */}
        <div className="mb-5">
          <h2 className="display-5 fw-bold text-dark mb-3">
            What Our Customers Say
          </h2>
          <p className="lead text-dark" style={{ fontSize: '18px', maxWidth: '600px' }}>
            Discover the reasons why people loves us and become your go-to partner.
          </p>
        </div>

        {/* Testimonials Grid */}
        <Row className="g-5">
          {/* Left Column - Single Testimonial */}
          <Col lg={6}>
            <div 
              className="bg-white rounded p-5 h-100"
              style={{ 
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                position: 'relative',
                minHeight: '400px'
              }}
            >
              {/* Quote Icon */}
              <div 
                className="position-absolute"
                style={{ 
                  top: '30px', 
                  left: '30px',
                  color: '#2E7D32'
                }}
              >
                <FaQuoteLeft size={60} />
              </div>
              
              {/* Testimonial Text */}
              <p 
                className="text-dark mb-5"
                style={{ 
                  fontSize: '18px',
                  lineHeight: '1.6',
                  marginTop: '50px'
                }}
              >
                {testimonials[0].text}
              </p>
              
              {/* Author Info */}
              <div className="d-flex align-items-center">
                <img
                  src={testimonials[0].avatar}
                  alt={testimonials[0].author}
                  className="rounded-circle me-4"
                  style={{ 
                    width: '70px', 
                    height: '70px',
                    objectFit: 'cover'
                  }}
                />
                <div>
                  <div className="fw-bold text-dark" style={{ fontSize: '18px' }}>{testimonials[0].author}</div>
                </div>
              </div>
            </div>
          </Col>

          {/* Right Column - Two Testimonials */}
          <Col lg={6}>
            <Row className="g-5">
              {/* Top Right Testimonial */}
              <Col xs={12}>
                <div 
                  className="bg-white rounded p-5"
                  style={{ 
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                    position: 'relative',
                    minHeight: '200px'
                  }}
                >
                  {/* Quote Icon */}
                  <div 
                    className="position-absolute"
                    style={{ 
                      top: '25px', 
                      left: '25px',
                      color: '#2E7D32'
                    }}
                  >
                    <FaQuoteLeft size={56} />
                  </div>
                  
                  {/* Testimonial Text */}
                  <p 
                    className="text-dark mb-4"
                    style={{ 
                      fontSize: '17px',
                      lineHeight: '1.6',
                      marginTop: '40px'
                    }}
                  >
                    {testimonials[1].text}
                  </p>
                  
                  {/* Author Info */}
                  <div className="d-flex align-items-center">
                    <img
                      src={testimonials[1].avatar}
                      alt={testimonials[1].author}
                      className="rounded-circle me-3"
                      style={{ 
                        width: '60px', 
                        height: '60px',
                        objectFit: 'cover'
                      }}
                    />
                    <div>
                      <div className="fw-bold text-dark" style={{ fontSize: '16px' }}>{testimonials[1].author}</div>
                    </div>
                  </div>
                </div>
              </Col>

              {/* Bottom Right Testimonial */}
              <Col xs={12}>
                <div 
                  className="bg-white rounded p-5"
                  style={{ 
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                    position: 'relative',
                    minHeight: '200px'
                  }}
                >
                  {/* Quote Icon */}
                  <div 
                    className="position-absolute"
                    style={{ 
                      top: '25px', 
                      left: '25px',
                      color: '#2E7D32'
                    }}
                  >
                    <FaQuoteLeft size={56} />
                  </div>
                  
                  {/* Testimonial Text */}
                  <p 
                    className="text-dark mb-4"
                    style={{ 
                      fontSize: '17px',
                      lineHeight: '1.6',
                      marginTop: '40px'
                    }}
                  >
                    {testimonials[2].text}
                  </p>
                  
                  {/* Author Info */}
                  <div className="d-flex align-items-center">
                    <img
                      src={testimonials[2].avatar}
                      alt={testimonials[2].author}
                      className="rounded-circle me-3"
                      style={{ 
                        width: '60px', 
                        height: '60px',
                        objectFit: 'cover'
                      }}
                    />
                    <div>
                      <div className="fw-bold text-dark" style={{ fontSize: '16px' }}>{testimonials[2].author}</div>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Testimonials;
