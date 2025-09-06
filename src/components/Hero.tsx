import React, { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaPalette } from 'react-icons/fa';

const Hero: React.FC = () => {
  const [showCustomizePanel, setShowCustomizePanel] = useState(false);
  const [selectedFont, setSelectedFont] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);

  const fontOptions = [
    'Arial, sans-serif',
    'Georgia, serif', 
    'Times New Roman, serif',
    'Helvetica, sans-serif',
    'Verdana, sans-serif',
    'Courier New, monospace',
    'Impact, sans-serif',
    'Comic Sans MS, cursive',
    'Trebuchet MS, sans-serif'
  ];

  const colorOptions = [
    ['#8BC34A', '#4CAF50'], // Green
    ['#2196F3', '#1976D2'], // Blue  
    ['#4CAF50', '#388E3C'], // Green variant
    ['#F44336', '#D32F2F'], // Red
    ['#E91E63', '#C2185B'], // Pink
    ['#FF5722', '#E64A19'], // Orange
    ['#673AB7', '#512DA8'], // Purple
    ['#FF9800', '#F57C00'], // Amber
    ['#009688', '#00796B'], // Teal
    ['#795548', '#5D4037'], // Brown
    ['#00BCD4', '#0097A7']  // Cyan
  ];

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
            {/* Welcome Text */}
            <p className="text-uppercase mb-4 fw-medium" style={{ letterSpacing: '2px', fontSize: '14px' }}>
              WELCOME TO URBAN JUNGLE CO.
            </p>
            
            {/* Main Heading */}
            <h1 
              className="display-3 fw-bold mb-5" 
              style={{ 
                lineHeight: '1.2',
                fontFamily: fontOptions[selectedFont]
              }}
            >
              Discover the Beauty of<br />
              Nature at Your Fingertips
            </h1>
            
            {/* Shop Now Button */}
            <Button 
              className="px-5 py-3 fw-semibold text-white border-0 rounded-pill"
              style={{ 
                backgroundColor: colorOptions[selectedColor][0],
                fontSize: '16px',
                minWidth: '150px'
              }}
            >
              Shop Now
            </Button>
          </Col>
        </Row>
      </Container>
      
            {/* Customize Button - Fixed Position */}
      <div 
        className="position-fixed d-flex align-items-center" 
        style={{ 
          top: '50%', 
          right: showCustomizePanel ? '400px' : '30px',
          transform: 'translateY(-50%)',
          transition: 'right 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          zIndex: 1051
        }}
      >
        <Button 
          className="d-flex align-items-center px-3 py-2"
          style={{ 
            fontSize: '14px',
            backgroundColor: 'white',
            color: 'black',
            border: '1px solid #ddd',
            fontWeight: '500',
            borderRadius: showCustomizePanel ? '8px 0 0 8px' : '8px',
            borderRight: showCustomizePanel ? 'none' : '1px solid #ddd',
            transform: showCustomizePanel ? 'scale(0.95)' : 'scale(1)',
            transition: 'transform 0.3s ease-in-out, border-radius 0.4s ease, border-right 0.4s ease'
          }}
          onClick={() => setShowCustomizePanel(!showCustomizePanel)}
        >
          <FaPalette className="me-2" size={14} />
          Customize
        </Button>
      </div>


      {/* Customization Sidebar */}
      <div 
        className={`position-fixed top-0 end-0 h-100 bg-white shadow-lg`}
        style={{ 
          width: '400px',
          zIndex: 1050,
          transform: showCustomizePanel ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          opacity: showCustomizePanel ? 1 : 0,
          visibility: showCustomizePanel ? 'visible' : 'hidden',
          overflowY: 'auto',
          overflowX: 'hidden'
        }}
      >
        <div className="p-4" style={{ minHeight: '100%' }}>
          <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
            <h5 className="mb-0 fw-bold text-dark">Generic eCommerce</h5>
            <Button 
              variant="link" 
              className="p-1 text-muted border rounded"
              onClick={() => setShowCustomizePanel(false)}
              style={{ 
                fontSize: '18px', 
                lineHeight: '1',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none'
              }}
            >
              ×
            </Button>
          </div>
          
          <p className="text-muted mb-4">
            Use the template as-is or try different colors and fonts from the options below.
          </p>

          {/* Font Options */}
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0 fw-bold">Try Other Fonts</h6>
            </div>
            <div className="row g-2">
              {fontOptions.map((font, index) => (
                <div key={index} className="col-4">
                  <Button
                    variant="outline-secondary"
                    className="w-100 p-2 border"
                    style={{ 
                      fontFamily: font,
                      fontSize: '18px',
                      height: '50px',
                      backgroundColor: 'white',
                      border: selectedFont === index ? '2px solid #000' : '1px solid #dee2e6',
                      color: '#333'
                    }}
                    onClick={() => setSelectedFont(index)}
                  >
                    Aa
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Color Options */}
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0 fw-bold">Try Other Colors</h6>
            </div>
            <div className="row g-2">
              {colorOptions.map((colors, index) => (
                <div key={index} className="col-3">
                  <Button
                    variant="outline-secondary"
                    className="w-100 p-0 border"
                    style={{ 
                      height: '50px',
                      backgroundColor: 'white',
                      border: selectedColor === index ? '2px solid #000' : '1px solid #dee2e6',
                      position: 'relative'
                    }}
                    onClick={() => setSelectedColor(index)}
                  >
                    <div 
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        display: 'flex',
                        gap: '4px'
                      }}
                    >
                      <div 
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          backgroundColor: colors[0]
                        }}
                      ></div>
                      <div 
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          backgroundColor: colors[1]
                        }}
                      ></div>
                    </div>
                  </Button>
                </div>
              ))}
            </div>
          </div>

                        {/* Action Buttons */}
              <div className="d-grid gap-2">
                <Button 
                  className="py-3 fw-semibold text-white border-0 rounded"
                  style={{ 
                    backgroundColor: '#4285f4',
                    fontSize: '16px'
                  }}
                >
                  Buy Now
                </Button>
                <Button 
                  variant="outline-primary"
                  className="py-3 fw-semibold border rounded"
                  style={{ 
                    color: '#4285f4',
                    fontSize: '16px'
                  }}
                >
                  Learn how to use this template
                </Button>
              </div>
        </div>
      </div>

      {/* Backdrop */}
      {showCustomizePanel && (
        <div 
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{ 
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1040
          }}
          onClick={() => setShowCustomizePanel(false)}
        />
      )}
    </section>
  );
};

export default Hero;
