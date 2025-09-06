import React, { useState, useEffect } from 'react';
import { Container, Button } from 'react-bootstrap';

const FlashSale: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      className="position-relative d-flex align-items-center justify-content-center text-white py-5"
      style={{
        minHeight: '400px',
        backgroundImage: 'url("https://images.unsplash.com/photo-1592931500015-822082c09481?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGdyZWVuJTIwdHJlZXMlMjBvciUyMGdyZWVuJTIwbGVhdmVzfGVufDB8fDB8fHww")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      
      <div 
        className="position-absolute"
        style={{ 
          top: '20px', 
          right: '20px',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          padding: '15px 20px',
          borderRadius: '10px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
        }}
      >
        <div className="text-center">
          <div className="text-muted mb-2" style={{ fontSize: '12px', fontWeight: '600' }}>
            FLASH SALE ENDS IN
          </div>
          <div className="d-flex align-items-center">
            <div className="text-center me-2">
              <div 
                className="fw-bold text-dark"
                style={{ fontSize: '24px', lineHeight: '1' }}
              >
                {timeLeft.hours.toString().padStart(2, '0')}
              </div>
              <div className="text-muted" style={{ fontSize: '10px' }}>H</div>
            </div>
            <div className="text-muted me-2" style={{ fontSize: '18px' }}>:</div>
            <div className="text-center me-2">
              <div 
                className="fw-bold text-dark"
                style={{ fontSize: '24px', lineHeight: '1' }}
              >
                {timeLeft.minutes.toString().padStart(2, '0')}
              </div>
              <div className="text-muted" style={{ fontSize: '10px' }}>M</div>
            </div>
            <div className="text-muted me-2" style={{ fontSize: '18px' }}>:</div>
            <div className="text-center">
              <div 
                className="fw-bold text-dark"
                style={{ fontSize: '24px', lineHeight: '1' }}
              >
                {timeLeft.seconds.toString().padStart(2, '0')}
              </div>
              <div className="text-muted" style={{ fontSize: '10px' }}>S</div>
            </div>
          </div>
        </div>
      </div>

      <Container>
        <div className="text-center">
          {/* Main Title */}
          <h1 
            className="display-4 fw-bold mb-3"
            style={{ 
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              lineHeight: '1.2'
            }}
          >
            Flash Sale: Up to 50% Off
          </h1>
          
          {/* Subtitle */}
          <h2 
            className="h3 fw-bold mb-4"
            style={{ 
              textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
            }}
          >
            On Select Items!
          </h2>
          
          {/* Description */}
          <p 
            className="lead mb-4 mx-auto"
            style={{ 
              maxWidth: '600px',
              textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
              fontSize: '18px'
            }}
          >
            Don't miss out on our flash sale event! For a limited time, enjoy up to 50% off on a selection of our best-selling products.
          </p>
          
          {/* Shop Now Button */}
          <Button 
            className="px-5 py-3 fw-semibold border-0 rounded-pill"
            style={{ 
              backgroundColor: 'white',
              color: '#2E7D32',
              fontSize: '18px',
              minWidth: '180px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#2E7D32';
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
              e.currentTarget.style.color = '#2E7D32';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.backgroundColor = '#1B5E20';
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.backgroundColor = '#2E7D32';
              e.currentTarget.style.color = 'white';
            }}
          >
            Shop Now
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default FlashSale;