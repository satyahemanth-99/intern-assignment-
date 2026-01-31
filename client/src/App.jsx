import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Products from './components/Products';
import AddProduct from './components/AddProduct';
import EditProduct from './components/EditProduct';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem('token'));
    };
  
    window.addEventListener('storage', handleStorageChange);
    
    // Also listen for custom event from Login component
    window.addEventListener('tokenUpdated', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('tokenUpdated', handleStorageChange);
    };
  }, []);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={!token ? <Login /> : <Navigate to="/products" />} />
          <Route path="/register" element={!token ? <Register /> : <Navigate to="/products" />} />
          <Route path="/products" element={token ? <Products /> : <Navigate to="/login" />} />
          <Route path="/add-product" element={token ? <AddProduct /> : <Navigate to="/login" />} />
          <Route path="/edit-product/:id" element={token ? <EditProduct /> : <Navigate to="/login" />} />
          <Route path="/" element={token ? <Navigate to="/products" /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;