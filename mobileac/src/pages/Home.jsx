import { useState, useEffect } from 'react';
import { productAPI } from '../api';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await productAPI.getAll();
            setProducts(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to load products');
            setLoading(false);
        }
    };

    if (loading) return <div className="spinner"></div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="home">
            <div className="home-header">
                <h1>Mobile Accessories</h1>
                <p>Find the perfect accessories for your mobile device</p>
            </div>

            <div className="products-grid">
                {products.length === 0 ? (
                    <div className="no-products">
                        <p>No products available yet. Admin can add products from the dashboard.</p>
                    </div>
                ) : (
                    products.map((product) => (
                        <Link to={`/product/${product._id}`} key={product._id} className="product-card">
                            <div className="product-image">
                                <img src={product.image} alt={product.name} />
                            </div>
                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <p className="product-category">{product.category}</p>
                                <p className="product-price">${product.price}</p>
                                <span className={`stock-badge ${product.inStock ? 'in-stock' : 'out-stock'}`}>
                                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                                </span>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
};

export default Home;
