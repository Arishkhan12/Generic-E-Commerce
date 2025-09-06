import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaShoppingBag, FaStar  } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  rating: number;
}

const PopularProducts: React.FC = () => {
  const { addToCart } = useCart();

  const products: Product[] = [
    {
      id: 4,
      name: "Desert Bloom",
      category: "Indoor Plants",
      price: "$70.00",
      image: "https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-05-400x434.jpg",
      rating: 0
    },
    {
      id: 5,
      name: "Golden Glow",
      category: "Indoor Plants", 
      price: "$85.00",
      image: "https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-04-400x434.jpg",
      rating: 0
    },
    {
      id: 6,
      name: "Silver Mist",
      category: "Indoor Plants",
      price: "$92.00", 
      image: "https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-03-400x434.jpg",
      rating: 0
    }
  ];

  const handleAddToCart = (product: Product) => {
    // Convert price from string (e.g., "$70.00") to number (e.g., 70)
    const numericPrice = Number(product.price.replace(/[^0-9.-]+/g,""));
    addToCart({
      ...product,
      price: numericPrice,
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <FaStar 
        key={index} 
        className={index < rating ? 'text-warning' : 'text-muted'} 
        size={14}
        style={{ opacity: index < rating ? 1 : 0.3 }}
      />
    ));
  };

  return (
    <section className="py-5 bg-white position-relative">
      <Container>
        {/* Section Title */}
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-dark">Popular Products</h2>
        </div>

        {/* Products Grid */}
        <Row className="g-4">
          {products.map((product) => (
            <Col key={product.id} lg={4} md={6}>
              <div className="position-relative">
                {/* Product Image */}
                <div className="position-relative mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-100 rounded"
                    style={{ 
                      height: '500px', 
                      width: '500px',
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
                    onClick={() => handleAddToCart(product)}
                  >
                    <FaShoppingBag 
                      size={16} 
                      className="text-muted"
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
    </section>
  );
};

export default PopularProducts;
