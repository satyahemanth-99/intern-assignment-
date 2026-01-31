import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AddProduct = () => {
    const [product, setProduct] = useState({
        productId: '',
        name: '',
        price: '',
        company: '',
        rating: '',
        featured: false
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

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

            await axios.post('https://intern-assignment-1-r6dh.onrender.com/api/products', productData, {
                headers: { Authorization: `Bearer ${token}` }
            });

            alert('Product added successfully!');
            navigate('/products');
        } catch (err) {
            console.error('ERROR:', err.response?.data || err.message);
            setError(err.response?.data?.msg || 'Failed to add product');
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

    return (
        <div className="form-container">
            <div className="form-card">
                <h2>Add Product</h2>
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
                        <button type="submit" className="btn-primary">Add Product</button>
                        <button type="button" onClick={() => navigate('/products')} className="btn-cancel">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddProduct;
