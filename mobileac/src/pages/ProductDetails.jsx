import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../api';
import { ArrowLeft } from 'lucide-react';
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            const response = await productAPI.getOne(id);
            setProduct(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to load product');
            setLoading(false);
        }
    };

    if (loading) return <div className="spinner"></div>;
    if (error) return <div className="error">{error}</div>;
    if (!product) return <div className="error">Product not found</div>;

    return (
        <div className="product-details">
            <button onClick={() => navigate('/')} className="back-btn">
                <ArrowLeft size={20} />
                Back to Products
            </button>

            <div className="product-details-container">
                <div className="product-details-image">
                    <img src={product.image} alt={product.name} />
                </div>

                <div className="product-details-info">
                    <h1>{product.name}</h1>
                    <p className="category">{product.category}</p>

                    <div className="price-section">
                        <span className="price">${product.price}</span>
                        <span className={`stock ${product.inStock ? 'in-stock' : 'out-stock'}`}>
                            {product.inStock ? 'In Stock' : 'Out of Stock'}
                        </span>
                    </div>

                    <div className="description">
                        <h3>Description</h3>
                        <p>{product.description}</p>
                    </div>

                    <button className="btn btn-primary add-to-cart-btn" disabled={!product.inStock}>
                        {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
