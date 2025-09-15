import React, { useState, useEffect, useMemo, useRef } from 'react';
import './EcomInventory.css';
import { FaEdit, FaTrash, FaEye, FaSearch, FaChevronDown } from 'react-icons/fa';
import { BsThreeDotsVertical } from 'react-icons/bs';


const initialInventory = [
  {
    name: 'Regular Fit Cashmere jumper',
    description: 'A luxurious cashmere jumper with a regular fit.',
    price: 3199,
    originalPrice: 7999,
    discount: '60% off',
    image: '/images/men.png',
    category: 'Clothing',
    stock: 10,
    status: 'In Stock',
  },
  {
    name: 'Luxury Wool Coat',
    description: 'Elegant wool coat for winter.',
    price: 5999,
    originalPrice: 9999,
    discount: '40% off',
    image: '/images/men.png',
    category: 'Formal Wear',
    stock: 2,
    status: 'Low Stock',
  },
  {
    name: 'Luxury Wool Coat',
    description: 'Elegant wool coat for winter.',
    price: 5999,
    originalPrice: 9999,
    discount: '40% off',
    image: '/images/men.png',
    category: 'Accesories',
    stock: 2,
    status: 'Low Stock',
  },
  {
    name: 'Luxury Wool Coat',
    description: 'Elegant wool coat for winter.',
    price: 5999,
    originalPrice: 9999,
    discount: '40% off',
    image: '/images/men.png',
    category: 'Formal Wear',
    stock: 2,
    status: 'Low Stock',
  },
];

export default function EcomInventory() {
  const [inventory, setInventory] = useState(initialInventory);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [stockFilter, setStockFilter] = useState('');
  const [sortOption, setSortOption] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [stockDropdownOpen, setStockDropdownOpen] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [viewProduct, setViewProduct] = useState(null);
  const [editIndex, setEditIndex] = useState(null);
  const [alertMessage, setAlertMessage] = useState([]);
  const [openActionMenu, setOpenActionMenu] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    stock: '',
    status: '',
    description: '',
    price: '',
    image: '',
    discount: '',
  });

  const categories = [...new Set(initialInventory.map(item => item.category))];

  const stockStatuses = ['All Stock', 'In Stock', 'Low Stock', 'Out of Stock'];
  const dropdownRef = useRef(null);
  const stockDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current && !dropdownRef.current.contains(e.target) &&
        stockDropdownRef.current && !stockDropdownRef.current.contains(e.target)
      ) {
        setDropdownOpen(false);
        setStockDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredInventory = useMemo(() => {
    return inventory
      .filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) &&
        (categoryFilter && categoryFilter !== 'All Categories'
          ? item.category === categoryFilter
          : true) &&
        (stockFilter && stockFilter !== 'All Stock'
          ? item.status === stockFilter
          : true)
      )
      .sort((a, b) => {
        if (sortOption === 'name-asc') return a.name.localeCompare(b.name);
        if (sortOption === 'name-desc') return b.name.localeCompare(a.name);
        if (sortOption === 'stock-asc') return a.stock - b.stock;
        if (sortOption === 'stock-desc') return b.stock - a.stock;
        return 0;
      });
  }, [inventory, search, categoryFilter, stockFilter, sortOption]);

  const getStatusClass = (status) => {
    switch (status) {
      case 'In Stock': return 'status in-stock';
      case 'Out of Stock': return 'status out-of-stock';
      case 'Low Stock': return 'status low-stock';
      default: return 'status';
    }
  };

  const handleView = (item) => setViewProduct(item);

  const handleDelete = (index) => {
    setInventory(prev => prev.filter((_, i) => i !== index));
    if (editIndex === index) {
      setEditIndex(null);
      setShowAddForm(false);
      setImagePreview(product.image || '')
      setImagePreview('');
    }
  };
  const handleEdit = (index) => {
    const product = inventory[index];

    // ✅ Clear previous preview first
    setImagePreview('');

    // ✅ Then set new preview after a short delay
    setTimeout(() => {
      setImagePreview(product.image || '');
    }, 0);

    setNewProduct({
      name: product.name,
      category: product.category,
      stock: product.stock.toString(),
      status: product.status,
      description: product.description,
      price: product.price,
      image: product.image,
      discount: product.discount || '',
    });

    setEditIndex(index);
    setShowAddForm(true);
  };

  const normalizeDiscount = (value) => {
    const trimmed = value.trim();
    return trimmed.includes('%') ? trimmed : `${trimmed}% off`;
  };

  return (
    <div className="inventory-container">
      <h1 className="title">Overview</h1>

      {/* Search + Filters */}
      <div className="filters">
        <div className="search-wrapper">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search products..."
            className="search-input"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="Filter-row">
        {/* Category Dropdown */}
        <div className="dropdown-wrapper" ref={dropdownRef}>
          <div className="custom-dropdown">
            <button className="dropdown-toggle" onClick={() => setDropdownOpen(prev => !prev)}>
              {categoryFilter || 'All Categories'}

            </button>
            {dropdownOpen && (
              <div className="dropdown-menu">
                {categories.map((cat, idx) => (
                  <button
                    key={idx}
                    className={`dropdown-item ${categoryFilter === cat ? 'active' : ''}`}
                    onClick={() => {
                      setCategoryFilter(cat);
                      setDropdownOpen(false);
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Stock Dropdown */}
        <div className="dropdown-wrapper" ref={stockDropdownRef}>
          <div className="custom-dropdown">
            <button className="dropdown-toggle" onClick={() => setStockDropdownOpen(prev => !prev)}>
              {stockFilter || 'All Stock'}

            </button>
            {stockDropdownOpen && (
              <div className="dropdown-menu">
                {stockStatuses.map((status, idx) => (
                  <button
                    key={idx}
                    className={`dropdown-item ${stockFilter === status ? 'active' : ''}`}
                    onClick={() => {
                      setStockFilter(status);
                      setStockDropdownOpen(false);
                    }}
                  >
                    {status}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Add Product Button */}
        <button className="add-product-btn" onClick={() => {
          setShowAddForm(prev => !prev);
          setEditIndex(null);
          setNewProduct({ name: '', category: '', stock: '', status: '', description: '', price: '', image: '', discount: '' });
            setImagePreview('');
        }}>
          {showAddForm ? 'Close Form' : '+ Add Product'}
        </button>
      </div>

      {/* Add/Edit Product Form */}
      {showAddForm && (
        <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
          <div className="modal-form" onClick={(e) => e.stopPropagation()}>
            <h3>{editIndex !== null ? 'Edit Product' : 'Add New Product'}</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const missingFields = [];
                if (!newProduct.name.trim()) missingFields.push('Product name is required.');
                if (!newProduct.category.trim()) missingFields.push('Category is required.');
                if (newProduct.stock === '') missingFields.push('Stock quantity is required.');
                if (!newProduct.price) missingFields.push('Price is required.');

                if (missingFields.length > 0) {
                  setAlertMessage(missingFields);
                  return;
                }

                const stockNum = parseInt(newProduct.stock, 10);
                const status =
                  stockNum === 0 ? 'Out of Stock'
                    : stockNum < 5 ? 'Low Stock'
                      : 'In Stock';

                const updatedProduct = {
                  ...newProduct,
                  stock: stockNum,
                  status,
                  discount: normalizeDiscount(newProduct.discount),
                };

                if (editIndex !== null) {
                  const updatedInventory = [...inventory];
                  updatedInventory[editIndex] = updatedProduct;
                  setInventory(updatedInventory);
                  setEditIndex(null);
                } else {
                  setInventory(prev => [...prev, updatedProduct]);
                }

                setNewProduct({ name: '', category: '', stock: '', status: '', description: '', price: '', image: '', discount: '' });
                setAlertMessage([]);
                setShowAddForm(false);
              }}
            >
              <input
                type="text"
                placeholder="Product Name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              />

              <select
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
              >
                <option value="">Select Category</option>
                {categories.slice(1).map((cat, idx) => (
                  <option key={idx} value={cat}>{cat}</option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Stock Quantity"
                value={newProduct.stock}
                onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
              />

              <input
                type="number"
                placeholder="Price"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              />

              <input
                type="text"
                placeholder="Offer (e.g. 20% off)"
                value={newProduct.discount}
                onChange={(e) => setNewProduct({ ...newProduct, discount: e.target.value })}
              />

              <textarea
                placeholder="Description"
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
              />
              <div className="image-upload-wrapper">
                <label className="custom-file-upload">
                  Upload Image
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const imageUrl = URL.createObjectURL(file);
                        setImagePreview(imageUrl);
                        setNewProduct({ ...newProduct, image: imageUrl });
                      }
                    }}
                  />
                </label>

                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="product-img-preview"
                  />
                )}
              </div>


              {alertMessage.length > 0 && (
                <div className="inline-alert">
                  <ul>
                    {alertMessage.map((msg, idx) => (
                      <li key={idx}>{msg}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="form-actions">
                <button type="submit">{editIndex !== null ? 'Update' : 'Add'}</button>
                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => {
                    setNewProduct({ name: '', category: '', stock: '', status: '', description: '', price: '', image: '', discount: '' });
                    setAlertMessage([]);
                    setShowAddForm(false);
                    setEditIndex(null);
                    setImagePreview('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Inventory Table */}
      <div className="inventory-card">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Product Name</th>
              <th>Offer</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Description</th>
              <th>Category</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInventory.length === 0 ? (
              <tr>
                <td colSpan="9" className="empty-row">No products found.</td>
              </tr>
            ) : (
              filteredInventory.map((item, idx) => (
                <tr key={`${item.name}-${idx}`}>
                  <td>
                    <img src={item.image || '/images/default.png'} alt={item.name} className="product-img" />
                  </td>
                  <td>{item.name}</td>
                  <td className="offer">{item.discount || '—'}</td>
                  <td>{item.price ? `₹${item.price}` : '—'}</td>
                  <td>{item.stock}</td>
                  <td>{item.description || '—'}</td>
                  <td>{item.category}</td>
                  <td>
                    <span className={getStatusClass(item.status)}>{item.status}</span>
                  </td>
                  <td className="actions-cell">
                    <div className="action-wrapper">
                      <button
                        className="action-toggle"
                        onClick={() => setOpenActionMenu(openActionMenu === idx ? null : idx)}
                      >
                        <BsThreeDotsVertical className="kebab-icon" />
                      </button>

                      {openActionMenu === idx && (
                        <div className="action-menu">
                          <button onClick={() => handleEdit(idx)}><FaEdit /> Edit</button>
                          <button onClick={() => handleDelete(idx)}><FaTrash />Delete</button>
                          <button onClick={() => handleView(item)}><FaEye />View</button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* View Product Modal */}
      {viewProduct && (
        <div className="modal-overlay" onClick={() => setViewProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Product Details</h3>
             {viewProduct.image && (
        <img
          src={viewProduct.image}
          alt={viewProduct.name}
          className="product-img-preview"  // You can style this in CSS as needed
        
        />
      )}

            <p><strong>Name:</strong> {viewProduct.name}</p>
            <p><strong>Category:</strong> {viewProduct.category}</p>
            <p><strong>Stock:</strong> {viewProduct.stock}</p>
            <p><strong>Status:</strong> {viewProduct.status}</p>
            <p><strong>Price:</strong> ₹{viewProduct.price}</p>
            <p><strong>Offer:</strong> {viewProduct.discount || '—'}</p>
            <p><strong>Description:</strong> {viewProduct.description || '—'}</p>
            <div className="modal-actions">
              <button onClick={() => setViewProduct(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
