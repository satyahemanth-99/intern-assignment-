import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const EditProduct = () => {
    const [product, setProduct] = useState({
        productId: '',
        name: '',
        price: '',
        company: '',
        rating: '',
        featured: false
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    setError('Please login first');
                    navigate('/login');
                    return;
                }

                const response = await axios.get(`https://intern-assignment-1-r6dh.onrender.com/api/products/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                const productData = response.data;
                setProduct({
                    productId: productData.productId,
                    name: productData.name,
                    price: productData.price.toString(),
                    company: productData.company,
                    rating: productData.rating ? productData.rating.toString() : '',
                    featured: productData.featured
                });
                setLoading(false);
            } catch (err) {
                console.error('Error fetching product:', err);
                setError('Failed to load product');
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // VALIDATION
        if (!product.productId || !product.name || !product.price || !product.company) {
            setError('Please fill all fields');
            return;
        }

        try {
            const token = localStorage.getItem('token');
            if (!token) {
                setError('Please login first');
                navigate('/login');
                return;
            }

            // FORMAT DATA FOR BACKEND
            const productData = {
                productId: product.productId,
                name: product.name,
                price: parseFloat(product.price),
                company: product.company,
                rating: product.rating ? parseFloat(product.rating) : undefined,
                featured: product.featured
            };

            await axios.put(`https://intern-assignment-1-r6dh.onrender.com/api/products/${id}`, productData, {
                headers: { Authorization: `Bearer ${token}` }
            });

            alert('Product updated successfully!');
            navigate('/products');
        } catch (err) {
            console.error('ERROR:', err.response?.data || err.message);
            setError(err.response?.data?.msg || 'Failed to update product');
        }
    };

    const handleChange = (e) => {
        if (e.target.name === 'price' && e.target.value && !/^\d*$/.test(e.target.value)) {
            return; // Only numbers for price
        }
        if (e.target.name === 'rating' && e.target.value) {
            const val = parseFloat(e.target.value);
            if (!/^\d*\.?\d*$/.test(e.target.value) || val > 5) {
                return; // Only numbers 0-5 for rating
            }
        }
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setProduct({ ...product, [e.target.name]: value });
    };

    if (loading) {
        return <div className="loading">Loading product...</div>;
    }

    return (
        <div className="form-container">
            <div className="form-card">
                <h2>Edit Product</h2>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <input name="productId" placeholder="Product ID *" value={product.productId} onChange={handleChange} required />
                    </div>
                    <div className="input-group">
                        <input name="name" placeholder="Name *" value={product.name} onChange={handleChange} required />
                    </div>
                    <div className="input-group">
                        <input name="price" type="text" placeholder="Price *" value={product.price} onChange={handleChange} required />
                    </div>
                    <div className="input-group">
                        <input name="company" placeholder="Company *" value={product.company} onChange={handleChange} required />
                    </div>
                    <div className="input-group">
                        <input name="rating" type="number" step="0.1" min="0" max="5" placeholder="Rating (0-5)" value={product.rating} onChange={handleChange} />
                    </div>
                    <div className="input-group">
                        <label>
                            Is this a featured product? (Highlights product for special visibility)
                            <input type="checkbox" name="featured" checked={product.featured} onChange={handleChange} />
                        </label>
                    </div>
                    {error && <div className="error">{error}</div>}
                    <div className="form-actions">
                        <button type="submit" className="btn-primary">Update Product</button>
                        <button type="button" onClick={() => navigate('/products')} className="btn-cancel">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditProduct;
