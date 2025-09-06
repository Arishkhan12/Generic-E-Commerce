import React, { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaShoppingBag, FaStar } from 'react-icons/fa';

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  rating: number;
}

const TrendingProducts: React.FC = () => {
  const [cartItems, setCartItems] = useState<number[]>([]);

  const products: Product[] = [
    {
      id: 1,
      name: "Zen Bamboo Grove",
      category: "Indoor Plants",
      price: "$90.00",
      image: "https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-01-400x434.jpg",
      rating: 5
    },
    {
      id: 2,
      name: "Starlight Succulent",
      category: "Indoor Plants", 
      price: "$95.00",
      image: "https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-02-400x432.jpg",
      rating: 5
    },
    {
      id: 3,
      name: "Silver Mist",
      category: "Indoor Plants",
      price: "$92.00", 
      image: "https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-03-400x434.jpg",
      rating: 5
    }
  ];

  const addToCart = (productId: number) => {
    setCartItems(prev => [...prev, productId]);
  };

  const isInCart = (productId: number) => {
    return cartItems.includes(productId);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <FaStar 
        key={index} 
        className={index < rating ? 'text-warning' : 'text-muted'} 
        size={14}
      />
    ));
  };

  return (
    <section id="shop" className="py-5 bg-white position-relative">
      <Container>
        {/* Section Title */}
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-dark">Trending Products</h2>
        </div>

        {/* Products Grid */}
        <Row className="g-4">
          {products.map((product) => (
            <Col key={product.id} lg={4} md={6}>
              <div className="position-relative">
                {/* Product Image */}
                <div className="position-relative mb-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-100 rounded"
                    style={{ 
                      height: '500px', 
                      objectFit: 'cover',
                      aspectRatio: '1/1'
                    }}
                  />
                  
                  {/* Shopping Bag Icon */}
                  <Button
                    variant="light"
                    className="position-absolute top-0 end-0 m-3 rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      border: 'none',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}
                    onClick={() => addToCart(product.id)}
                  >
                    <FaShoppingBag 
                      size={16} 
                      className={isInCart(product.id) ? 'text-success' : 'text-muted'} 
                    />
                  </Button>
                </div>

                {/* Product Info */}
                <div className="text-center">
                  {/* Rating */}
                  <div className="mb-2">
                    {renderStars(product.rating)}
                  </div>
                  
                  {/* Product Name */}
                  <h5 className="fw-bold text-dark mb-1">
                    {product.name}
                  </h5>
                  
                  {/* Category */}
                  <p className="text-muted mb-2" style={{ fontSize: '14px' }}>
                    {product.category}
                  </p>
                  
                  {/* Price */}
                  <p className="fw-bold text-dark mb-0" style={{ fontSize: '18px' }}>
                    {product.price}
                  </p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
      {/* Cart Counter */}
      {cartItems.length > 0 && (
        <div 
          className="position-fixed top-0 end-0 m-4 bg-success text-white rounded-circle d-flex align-items-center justify-content-center"
          style={{
            width: '30px',
            height: '30px',
            fontSize: '14px',
            fontWeight: 'bold',
            zIndex: 1000
          }}
        >
          {cartItems.length}
        </div>
      )}
    </section>
  );
};

export default TrendingProducts;