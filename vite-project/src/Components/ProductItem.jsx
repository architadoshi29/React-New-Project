import React from "react";
import { useNavigate } from "react-router-dom";

const ProductItem = ({ product, onDelete }) => {
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/products/${product.id}`);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      onDelete(product.id);
    }
  };

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm product-card">
        <img
          src={
            product.image && product.image.trim()
              ? product.image
              : "https://via.placeholder.com/400x220?text=No+Image"
          }
          className="card-img-top product-card-image"
          alt={product.title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://via.placeholder.com/400x220?text=No+Image";
          }}
        />
        <div className="card-body d-flex flex-column product-card-body">
          <h5 className="card-title product-card-title">{product.title}</h5>
          <p className="card-text text-muted mb-1">
            Category: <strong>{product.category}</strong>
          </p>
          <p className="card-text fw-bold mb-2 product-card-price">
            ${product.price}
          </p>
          {product.description && (
            <p className="card-text small flex-grow-1">{product.description}</p>
          )}
          <div className="d-flex justify-content-between mt-3">
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={handleEdit}
            >
              Edit
            </button>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;