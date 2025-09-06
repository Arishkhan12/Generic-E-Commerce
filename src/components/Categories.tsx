import React from 'react';
import { Container, Row, Col,  } from 'react-bootstrap';


interface Category {
  id: number;
  name: string;
  image: string;
}

const Categories: React.FC = () => {
  const categories: Category[] = [
    {
      id: 1,
      name: 'Houseplants',
      image: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/house-plant.jpg'
    },
    {
      id: 2,
      name: 'Outdoor Plants',
      image: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/outdoor-plant.jpg'
    },
    {
      id: 3,
      name: 'Succulents',
      image: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/succulents.jpg'
    },
    {
      id: 4,
      name: 'Desert Bloom',
      image: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/dessert-bloom.jpg'
    }
  ];

  return (
    <section className="categories-section py-5 position-relative" style={{ backgroundColor: 'white' }}>
      <Container>
        {/* Section Title */}
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-dark">Our Categories</h2>
        </div>

        {/* Categories Grid */}
        <Row className="g-4">
          {categories.map((category) => (
            <Col key={category.id} lg={3} md={6} sm={6} xs={12}>
              <div 
                className="category-card h-100 text-center"
                style={{
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div 
                  className="category-image mb-3"
                  style={{
                    height: '300px',
                    borderRadius: '15px',
                    overflow: 'hidden',
                    backgroundColor: 'white',
                    position: 'relative'
                  }}
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-100 h-100"
                    style={{
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  />
                  {/* Shadow effect */}
                  <div 
                    style={{
                      position: 'absolute',
                      bottom: '-10px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: '80%',
                      height: '20px',
                      background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), transparent)',
                      borderRadius: '50%',
                      filter: 'blur(10px)'
                    }}
                  />
                </div>
                <h4 
                  className="category-name fw-semibold text-dark mb-0"
                  style={{ fontSize: '1.2rem' }}
                >
                  {category.name}
                </h4>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Categories;
