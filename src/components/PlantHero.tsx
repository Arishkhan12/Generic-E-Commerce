import React from 'react';
import { Container, Button } from 'react-bootstrap';

const PlantHero: React.FC = () => {
  return (
    <section 
      className="position-relative d-flex align-items-center justify-content-center text-white py-5"
      style={{
        minHeight: '500px',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1712923130248-247ab1ade67a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGdyZWVuJTIwdHJlZSUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <Container>
        <div className="text-center">
          {/* Main Headline */}
          <h1 
            className="display-4 fw-bold mb-4"
            style={{ 
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              lineHeight: '1.2'
            }}
          >
            Ready to Find your Perfect Plant?
          </h1>
          
          {/* Sub-headline */}
          <p 
            className="lead mb-5 mx-auto"
            style={{ 
              maxWidth: '600px',
              textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
              fontSize: '20px',
              lineHeight: '1.6'
            }}
          >
            Browse our online store or visit us in person to experience the beauty of nature.
          </p>
          
          {/* Shop Now Button */}
          <Button 
            className="px-5 py-3 fw-semibold text-white border-0 rounded-pill"
            style={{ 
              background: 'linear-gradient(90deg, #8BC34A 0%, #4CAF50 100%)',
              fontSize: '18px',
              minWidth: '180px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}
          >
            Shop Now
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default PlantHero;
