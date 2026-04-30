import React, { useMemo } from 'react';
import { products } from '../../constants/products';
import { categories } from '../../constants/categories';

export const MenuSection = ({ category, setCategory, query, setQuery, onAdd }) => {
  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === 'all' || product.cat === category;
      const matchesSearch =
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.id.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });
  }, [category, query]);

  return (
    <section className="main-content">
      <div className="terminal-header">
        <h1>FamilyFOOD - MENU</h1>
        <input
          type="text"
          className="search-bar"
          placeholder="Search food name or code (e.g. M1)..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="category-nav">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`cat-btn ${category === cat.id ? 'active' : ''}`}
            onClick={() => {
              setCategory(cat.id);
              setQuery('');
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filteredProducts.length === 0 ? (
          <div className="empty-state">No items found matching your search.</div>
        ) : (
          filteredProducts.map((product) => (
            <button
              key={product.id}
              type="button"
              className="product-card"
              onClick={() => onAdd(product.id)}
            >
              <div className="item-placeholder">[ {product.placeholder} ]</div>
              <div className="product-name">{product.name}</div>
              <small>{product.id}</small>
              <span className="price">₱{product.price.toFixed(2)}</span>
            </button>
          ))
        )}
      </div>
    </section>
  );
};