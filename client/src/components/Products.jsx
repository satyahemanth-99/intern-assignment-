import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({
        featuredOnly: false,
        maxPrice: '',
        minRating: ''
    });
    const [showFilters, setShowFilters] = useState(false);
    const navigate = useNavigate();
    const firstName = localStorage.getItem('firstName');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('firstName');
        
        // Dispatch custom event to notify App.jsx
        window.dispatchEvent(new Event('tokenUpdated'));
        
        navigate('/login');
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setError('');
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                return;
            }
            const response = await axios.get('http://localhost:5000/api/products', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProducts(response.data);
        } catch (err) {
            console.error('Failed to fetch products:', err);
            setError('Failed to load products. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const deleteProduct = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                const token = localStorage.getItem('token');
                await axios.delete(`http://localhost:5000/api/products/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                alert('Product deleted successfully!');
                fetchProducts(); // Refresh list
            } catch (err) {
                console.error('Delete failed:', err);
                alert('Failed to delete product');
            }
        }
    };

    // Filter products based on criteria
    const filteredProducts = products.filter(product => {
        // Filter by featured
        if (filters.featuredOnly && !product.featured) {
            return false;
        }
        
        // Filter by max price
        if (filters.maxPrice && product.price > parseFloat(filters.maxPrice)) {
            return false;
        }
        
        // Filter by min rating
        if (filters.minRating && (!product.rating || product.rating < parseFloat(filters.minRating))) {
            return false;
        }
        
        return true;
    });

    const handleFilterChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFilters({ ...filters, [e.target.name]: value });
    };

    const clearFilters = () => {
        setFilters({
            featuredOnly: false,
            maxPrice: '',
            minRating: ''
        });
    };

    if (loading) return (
        <div className="products-container">
            <div className="loading">
                <p>Loading products...</p>
            </div>
        </div>
    );

    return (
        <div className="products-container">
            <div className="header">
                <div>
                    <h1>Products ({filteredProducts.length})</h1>
                    <p>Welcome, <strong>{firstName}</strong></p>
                </div>
                <div className="header-actions">
                    <button onClick={() => setShowFilters(!showFilters)} className="btn-filters">
                        🔍 Filters {(filters.featuredOnly || filters.maxPrice || filters.minRating) && '(Active)'}
                    </button>
                    <Link to="/add-product" className="btn-primary">+ Add Product</Link>
                    <button onClick={handleLogout} className="btn-logout">Logout</button>
                </div>
            </div>

            {/* Filter Section */}
            {showFilters && (
                <div className="filters-section">
                    <div className="filters-container">
                        <div className="filter-item">
                            <label>
                                <input 
                                    type="checkbox" 
                                    name="featuredOnly" 
                                    checked={filters.featuredOnly} 
                                    onChange={handleFilterChange} 
                                />
                                Show Featured Only
                            </label>
                        </div>
                        <div className="filter-item">
                            <label>Max Price:</label>
                            <input 
                                type="number" 
                                name="maxPrice" 
                                placeholder="Enter max price"
                                value={filters.maxPrice}
                                onChange={handleFilterChange}
                                className="filter-input"
                            />
                        </div>
                        <div className="filter-item">
                            <label>Min Rating:</label>
                            <input 
                                type="number" 
                                name="minRating" 
                                placeholder="Min rating (0-5)"
                                step="0.1"
                                min="0"
                                max="5"
                                value={filters.minRating}
                                onChange={handleFilterChange}
                                className="filter-input"
                            />
                        </div>
                        <button onClick={clearFilters} className="btn-clear-filters">Clear</button>
                    </div>
                </div>
            )}

            {error && <div className="error-message">{error}</div>}

            {filteredProducts.length === 0 ? (
                <div className="no-products">
                    <p>No products found matching your filters.</p>
                    {(filters.featuredOnly || filters.maxPrice || filters.minRating) && (
                        <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
                    )}
                </div>
            ) : (
                <div className="products-grid">
                    {filteredProducts.map((product) => (
                        <div key={product._id} className="product-card">
                            <h3>{product.name}</h3>
                            <div className="product-details">
                                <p><strong>ID:</strong> {product.productId}</p>
                                <p><strong>Price:</strong> ₹{product.price}</p>
                                <p><strong>Company:</strong> {product.company}</p>
                                {product.rating && <p><strong>Rating:</strong> {product.rating}⭐</p>}
                                {product.featured && <span className="featured">⭐ Featured</span>}
                                {product.createdAt && <p className="created-date">Added: {new Date(product.createdAt).toLocaleDateString()}</p>}
                            </div>
                            <div className="product-actions">
                                <button
                                    onClick={() => navigate(`/edit-product/${product._id}`)}
                                    className="btn-edit"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => deleteProduct(product._id)}
                                    className="btn-delete"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Products;
