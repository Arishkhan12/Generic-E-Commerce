import React, { useState, useEffect, useMemo } from 'react';
import { FaPalette, FaSync } from 'react-icons/fa';

const CustomizeButton: React.FC = () => {
  const [showCustomizePanel, setShowCustomizePanel] = useState(false);
  const [selectedFont, setSelectedFont] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);

  const fontOptions = useMemo(() => [
    'Arial, sans-serif',
    'Georgia, serif', 
    'Times New Roman, serif',
    'Helvetica, sans-serif',
    'Verdana, sans-serif',
    'Courier New, monospace',
    'Impact, sans-serif',
    'Comic Sans MS, cursive',
    'Trebuchet MS, sans-serif'
  ], []);

  const colorOptions = useMemo(() => [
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
  ], []);

  // Apply font changes to the entire website
  useEffect(() => {
    const fontFamily = fontOptions[selectedFont];
    document.body.style.fontFamily = fontFamily;
    
    // Also apply to all headings and text elements
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, div, a, button');
    headings.forEach(element => {
      (element as HTMLElement).style.fontFamily = fontFamily;
    });
  }, [selectedFont, fontOptions]);

  // Apply color changes to the entire website
  useEffect(() => {
    const [primaryColor] = colorOptions[selectedColor];
    
    // Update all buttons with success variant (green buttons)
    const successButtons = document.querySelectorAll('.btn-success, button[style*="background-color: #4CAF50"], button[style*="background-color: #28a745"]');
    successButtons.forEach(button => {
      (button as HTMLElement).style.backgroundColor = primaryColor;
      (button as HTMLElement).style.borderColor = primaryColor;
    });

    // Update all primary colored elements
    const primaryElements = document.querySelectorAll('[style*="background-color: #4CAF50"], [style*="color: #4CAF50"]');
    primaryElements.forEach(element => {
      const style = (element as HTMLElement).style;
      if (style.backgroundColor === 'rgb(76, 175, 80)' || style.backgroundColor === '#4CAF50') {
        style.backgroundColor = primaryColor;
      }
      if (style.color === 'rgb(76, 175, 80)' || style.color === '#4CAF50') {
        style.color = primaryColor;
      }
    });

    // Update Bootstrap success buttons
    const bootstrapSuccess = document.querySelectorAll('.btn-success');
    bootstrapSuccess.forEach(button => {
      (button as HTMLElement).style.backgroundColor = primaryColor;
      (button as HTMLElement).style.borderColor = primaryColor;
    });

    // Update any elements with green background
    const greenElements = document.querySelectorAll('[style*="background-color: #4CAF50"], [style*="background-color: #28a745"]');
    greenElements.forEach(element => {
      (element as HTMLElement).style.backgroundColor = primaryColor;
    });
  }, [selectedColor, colorOptions]);

  return (
    <>
      {/* Customize Button */}
      <button
        onClick={() => setShowCustomizePanel(!showCustomizePanel)}
        style={{
          position: 'fixed',
          top: '50%',
          right: showCustomizePanel ? '400px' : '20px',
          transform: 'translateY(-50%)',
          zIndex: 1000,
          backgroundColor: 'white',
          color: 'black',
          border: '2px solid #ddd',
          borderRadius: '8px',
          padding: '12px 16px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px',
          fontWeight: '500',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
        }}
      >
        <FaPalette size={16} />
        Customize
      </button>

      {/* Connection Line */}
      {showCustomizePanel && (
        <div
          style={{
            position: 'fixed',
            top: '50%',
            right: '400px',
            transform: 'translateY(-50%)',
            width: '20px',
            height: '2px',
            backgroundColor: '#ddd',
            zIndex: 999
          }}
        />
      )}

      {/* Customize Panel */}
      {showCustomizePanel && (
        <>
          {/* Backdrop */}
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              zIndex: 998
            }}
            onClick={() => setShowCustomizePanel(false)}
          />
          
          {/* Sidebar */}
          <div
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: '400px',
              height: '100%',
              backgroundColor: 'white',
              zIndex: 999,
              padding: '30px',
              boxShadow: '-4px 0 20px rgba(0, 0, 0, 0.1)',
              transform: 'translateX(0)',
              transition: 'transform 0.3s ease',
              overflowY: 'auto'
            }}
          >
            {/* Header */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginBottom: '20px',
              paddingBottom: '15px',
              borderBottom: '1px solid #eee'
            }}>
              <h5 style={{ margin: 0, color: '#333', fontWeight: 'bold', fontSize: '18px' }}>
                Generic eCommerce
              </h5>
              <button
                onClick={() => setShowCustomizePanel(false)}
                style={{
                  width: '32px',
                  height: '32px',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  backgroundColor: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontSize: '18px',
                  color: '#666'
                }}
              >
                ×
              </button>
            </div>
            
            {/* Description */}
            <p style={{ 
              color: '#666', 
              marginBottom: '30px', 
              fontSize: '14px',
              lineHeight: '1.5'
            }}>
              Use the template as-is or try different colors and fonts from the options below.
            </p>
            
            {/* Font Selection */}
            <div style={{ marginBottom: '30px' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '15px' 
              }}>
                <h6 style={{ margin: 0, color: '#333', fontWeight: 'bold', fontSize: '16px' }}>
                  Try Other Fonts
                </h6>
                <FaSync size={14} color="#999" style={{ cursor: 'pointer' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                {fontOptions.map((font, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedFont(index)}
                    style={{
                      height: '50px',
                      border: selectedFont === index ? '2px solid #000' : '1px solid #dee2e6',
                      borderRadius: '4px',
                      backgroundColor: 'white',
                      cursor: 'pointer',
                      fontSize: '18px',
                      fontFamily: font,
                      color: '#333',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    Aa
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div style={{ marginBottom: '30px' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '15px' 
              }}>
                <h6 style={{ margin: 0, color: '#333', fontWeight: 'bold', fontSize: '16px' }}>
                  Try Other Colors
                </h6>
                <FaSync size={14} color="#999" style={{ cursor: 'pointer' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                {colorOptions.map((colors, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(index)}
                    style={{
                      height: '50px',
                      border: selectedColor === index ? '2px solid #000' : '1px solid #dee2e6',
                      borderRadius: '4px',
                      backgroundColor: 'white',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px'
                    }}
                  >
                    <div style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      backgroundColor: colors[0]
                    }} />
                    <div style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      backgroundColor: colors[1]
                    }} />
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' }}>
              {/* Buy Now Button */}
              <button
                style={{
                  width: '100%',
                  height: '50px',
                  backgroundColor: '#4285f4',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                }}
              >
                Buy Now
              </button>
              
              {/* Learn Template Button */}
              <button
                style={{
                  width: '100%',
                  height: '50px',
                  backgroundColor: 'white',
                  color: '#4285f4',
                  border: '1px solid #4285f4',
                  borderRadius: '6px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                }}
              >
                Learn how to use this template
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default CustomizeButton;
